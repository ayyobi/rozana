import type { APIRoute } from 'astro';
import { PB_COOKIE } from '@/lib/pocketbase/server';
import { forgetSettings, forgetToken } from '@/lib/server/session-cache';

export const POST: APIRoute = ({ cookies, locals, redirect }) => {
  forgetToken(locals.pb.authStore.token);
  if (locals.user) forgetSettings(locals.user.id);
  locals.pb.authStore.clear();
  cookies.delete(PB_COOKIE, { path: '/' });
  return redirect('/connexion?bye=1', 303);
};
