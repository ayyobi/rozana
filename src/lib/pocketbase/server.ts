import PocketBase from 'pocketbase';
import type { AstroCookies } from 'astro';
import { serverEnv } from '@/lib/server/env';

export const PB_COOKIE = 'pb_auth';

/** URL PUBLIQUE de PocketBase, lue à l'exécution (transmise au navigateur via une balise meta). */
export function publicPbUrl(): string {
  return serverEnv('PUBLIC_PB_URL') || serverEnv('PUBLIC_POCKETBASE_URL') || 'http://127.0.0.1:8090';
}

/** Adresses possibles de PocketBase pour le serveur Astro, dans l'ordre de préférence. */
function serverPbCandidates(): string[] {
  const list = [serverEnv('PB_INTERNAL_URL'), serverEnv('PUBLIC_PB_URL'), serverEnv('PUBLIC_POCKETBASE_URL')]
    .filter((u): u is string => !!u)
    .map((u) => u.replace(/\/+$/, ''));
  if (!list.length) list.push('http://127.0.0.1:8090');
  return [...new Set(list)];
}

let activeUrl: string | null = null;
let checkedAt = 0;
let probing: Promise<string> | null = null;

/** URL de PocketBase vue par le serveur Astro (la dernière qui a répondu). */
export function serverPbUrl(): string {
  return activeUrl ?? serverPbCandidates()[0]!;
}

export type ProbeResult = { url: string; ok: boolean; reason: string };
let lastProbe: ProbeResult[] = [];

/** Dernier diagnostic : adresses essayées et raison de chaque échec (affiché sur la page de connexion). */
export function lastPbProbe(): ProbeResult[] {
  return lastProbe;
}

function describeError(err: unknown): string {
  const e = err as { name?: string; message?: string; cause?: { code?: string; message?: string } };
  if (e?.name === 'TimeoutError' || e?.name === 'AbortError') return 'délai dépassé (8 s)';
  const code = e?.cause?.code;
  if (code === 'ECONNREFUSED') return 'connexion refusée (rien ne tourne à cette adresse)';
  if (code === 'ENOTFOUND' || code === 'EAI_AGAIN') return 'nom de domaine introuvable (DNS)';
  if (code && /CERT|SSL|TLS/i.test(code)) return `certificat HTTPS refusé (${code})`;
  return code || e?.cause?.message || e?.message || 'erreur inconnue';
}

async function probe(url: string): Promise<ProbeResult> {
  if (!/^https?:\/\//.test(url)) return { url, ok: false, reason: 'adresse invalide (doit commencer par http:// ou https://)' };
  try {
    const res = await fetch(`${url}/api/health`, { signal: AbortSignal.timeout(8000) });
    // Toute réponse HTTP prouve que le serveur est joignable.
    return { url, ok: res.status < 500, reason: res.status < 500 ? 'OK' : `réponse HTTP ${res.status}` };
  } catch (err) {
    return { url, ok: false, reason: describeError(err) };
  }
}

/**
 * Choisit une adresse de PocketBase qui répond : d'abord PB_INTERNAL_URL (même machine, rapide),
 * sinon l'adresse publique. Ainsi le site marche aussi bien sur le VPS qu'en local avec le
 * PocketBase en ligne, sans rien lancer. Résultat gardé 30 s (5 s si rien ne répond).
 */
export function ensureServerPbUrl(): Promise<string> {
  const now = Date.now();
  if (activeUrl && now - checkedAt < 30_000) return Promise.resolve(activeUrl);
  probing ??= (async () => {
    const candidates = serverPbCandidates();
    let found: string | null = null;
    const results: ProbeResult[] = [];
    for (const url of candidates) {
      const r = await probe(url);
      results.push(r);
      if (r.ok) {
        found = url;
        break;
      }
    }
    lastProbe = results;
    if (!found) console.error('[rozana] PocketBase injoignable :', results.map((r) => `${r.url} → ${r.reason}`).join(' | '));
    if (found && found !== candidates[0] && found !== activeUrl) {
      console.warn(`[rozana] PocketBase injoignable à ${candidates[0]} : utilisation de ${found}.`);
    }
    activeUrl = found ?? candidates[0]!;
    checkedAt = found ? Date.now() : Date.now() - 25_000;
    return activeUrl;
  })().finally(() => {
    probing = null;
  });
  return probing;
}

/**
 * Crée une instance PocketBase propre à la requête (jamais partagée entre requêtes,
 * pour éviter toute fuite de session). L'authentification vient du cookie `pb_auth`.
 */
export function createServerPb(cookieHeader: string | null): PocketBase {
  const pb = new PocketBase(serverPbUrl());
  pb.autoCancellation(false);
  pb.authStore.loadFromCookie(cookieHeader ?? '', PB_COOKIE);
  return pb;
}

/**
 * Écrit le cookie de session. Il n'est PAS httpOnly : le SDK PocketBase du navigateur
 * doit lire le jeton pour parler directement à PocketBase (et plus tard synchroniser
 * la file hors ligne). Les données restent protégées par les règles d'accès PocketBase,
 * vérifiées côté serveur à chaque requête. `SameSite=Lax` + `Secure` en production.
 */
export function writeAuthCookie(pb: PocketBase, cookies: AstroCookies, secure: boolean): void {
  if (!pb.authStore.isValid) {
    cookies.delete(PB_COOKIE, { path: '/' });
    return;
  }
  cookies.set(PB_COOKIE, JSON.stringify({ token: pb.authStore.token, record: pb.authStore.record }), {
    path: '/',
    httpOnly: false,
    secure,
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 14,
  });
}

export type SetupStatus = { reachable: true; signupOpen: boolean; inviteRequired: boolean } | { reachable: false; tried: ProbeResult[] };

/** Indique si PocketBase répond et si l'inscription du premier compte est ouverte. */
export async function getSetupStatus(pb: PocketBase): Promise<SetupStatus> {
  try {
    const res = await pb.send<{ signupOpen?: boolean; inviteRequired?: boolean }>('/api/rozana/setup-status', { method: 'GET' });
    return { reachable: true, signupOpen: res.signupOpen === true, inviteRequired: res.inviteRequired === true };
  } catch (err) {
    const status = (err as { status?: number }).status;
    // 404 : PocketBase répond mais les hooks Rozana ne sont pas chargés → inscription fermée.
    if (typeof status === 'number' && status > 0) return { reachable: true, signupOpen: false, inviteRequired: false };
    const tried = lastProbe.some((r) => !r.ok) && !lastProbe.some((r) => r.ok)
      ? lastProbe
      : [{ url: pb.baseURL, ok: false, reason: describeError((err as { originalError?: unknown }).originalError ?? err) }];
    return { reachable: false, tried };
  }
}

/** Cookie `Secure` en HTTPS et en production (sauf test local sur localhost en HTTP). */
export function secureCookies(url: URL): boolean {
  if (url.protocol === 'https:') return true;
  return import.meta.env.PROD && !['localhost', '127.0.0.1'].includes(url.hostname);
}
