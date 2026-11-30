import type { APIRoute } from 'astro';
import { z } from 'zod';
import { ClientResponseError } from 'pocketbase';

/**
 * Lecture groupée : le navigateur envoie toutes ses lectures en UNE requête,
 * le serveur interroge PocketBase en local (PB_INTERNAL_URL) et renvoie tout.
 * Sécurité : les requêtes partent avec le jeton de l'utilisatrice, donc les
 * règles PocketBase (propriétaire uniquement) s'appliquent comme d'habitude.
 */
const COLLECTIONS = [
  'user_settings', 'categories', 'tasks', 'subtasks', 'events', 'projects', 'project_sections', 'habits', 'habit_logs',
  'finance_accounts', 'finance_categories', 'transactions', 'monthly_budgets', 'recurring_transactions', 'savings_goals',
  'savings_contributions', 'money_transfers', 'dashboard_widgets', 'ai_conversations', 'ai_messages',
] as const;

const schema = z.object({
  queries: z
    .array(z.object({ collection: z.enum(COLLECTIONS), filter: z.string().max(2000).optional(), sort: z.string().max(200).optional() }))
    .min(1)
    .max(40),
});

const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

export const POST: APIRoute = async ({ request, locals }) => {
  if (!locals.user) return json({ error: 'unauthorized' }, 401);
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return json({ error: 'invalid' }, 400);
  const pb = locals.pb;
  const results = await Promise.all(
    parsed.data.queries.map(async (q) => {
      try {
        const items = await pb.collection(q.collection).getFullList({ batch: 500, ...(q.filter ? { filter: q.filter } : {}), ...(q.sort ? { sort: q.sort } : {}) });
        return { items };
      } catch (err) {
        return { error: err instanceof ClientResponseError ? err.status || 502 : 500 };
      }
    }),
  );
  return json({ results });
};
