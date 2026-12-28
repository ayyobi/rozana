import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { ClientResponseError } from "pocketbase";
import { z } from "zod";
// src/pages/api/lists.ts
var lists_exports = /* @__PURE__ */ __exportAll({ POST: () => POST });
var schema = z.object({ queries: z.array(z.object({
	collection: z.enum([
		"user_settings",
		"categories",
		"tasks",
		"subtasks",
		"events",
		"projects",
		"project_sections",
		"habits",
		"habit_logs",
		"finance_accounts",
		"finance_categories",
		"transactions",
		"monthly_budgets",
		"recurring_transactions",
		"savings_goals",
		"savings_contributions",
		"money_transfers",
		"dashboard_widgets",
		"ai_conversations",
		"ai_messages"
	]),
	filter: z.string().max(2e3).optional(),
	sort: z.string().max(200).optional()
})).min(1).max(40) });
var json = (b, status = 200) => new Response(JSON.stringify(b), {
	status,
	headers: {
		"content-type": "application/json",
		"cache-control": "no-store"
	}
});
var POST = async ({ request, locals }) => {
	if (!locals.user) return json({ error: "unauthorized" }, 401);
	const parsed = schema.safeParse(await request.json().catch(() => null));
	if (!parsed.success) return json({ error: "invalid" }, 400);
	const pb = locals.pb;
	return json({ results: await Promise.all(parsed.data.queries.map(async (q) => {
		try {
			return { items: await pb.collection(q.collection).getFullList({
				batch: 500,
				...q.filter ? { filter: q.filter } : {},
				...q.sort ? { sort: q.sort } : {}
			}) };
		} catch (err) {
			return { error: err instanceof ClientResponseError ? err.status || 502 : 500 };
		}
	})) });
};
// \0virtual:astro:page:src/pages/api/lists@_@ts
var page = () => lists_exports;
export { page };
