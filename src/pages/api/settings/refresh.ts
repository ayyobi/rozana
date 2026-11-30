import type { APIRoute } from 'astro';
import { forgetSettings } from '@/lib/server/session-cache';

/** Vide le cache serveur des réglages après une modification. */
export const POST: APIRoute = ({ locals }) => {
  if (locals.user) forgetSettings(locals.user.id);
  return new Response(null, { status: 204 });
};
