import type { RecordModel } from 'pocketbase';
import type { UserSettings } from '@/types/models';

/**
 * Petits caches mémoire côté serveur pour éviter deux allers-retours vers
 * PocketBase à chaque page :
 *  - jetons déjà vérifiés (60 s) : un jeton révoqué reste accepté au plus 60 s ;
 *  - réglages de l'utilisatrice (60 s), vidés dès qu'elle les modifie.
 * Une seule instance du serveur Astro : un Map suffit.
 */
const TTL = 60_000;
const MAX = 500;

const tokens = new Map<string, { record: RecordModel; until: number }>();
const settings = new Map<string, { value: UserSettings; until: number }>();

function prune<T extends { until: number }>(m: Map<string, T>) {
  if (m.size < MAX) return;
  const now = Date.now();
  for (const [k, v] of m) if (v.until < now) m.delete(k);
  if (m.size >= MAX) m.clear();
}

export function getVerifiedToken(token: string): RecordModel | null {
  const hit = tokens.get(token);
  if (!hit) return null;
  if (hit.until < Date.now()) {
    tokens.delete(token);
    return null;
  }
  return hit.record;
}

export function rememberToken(token: string, record: RecordModel): void {
  prune(tokens);
  tokens.set(token, { record, until: Date.now() + TTL });
}

export function forgetToken(token: string): void {
  tokens.delete(token);
}

export function getCachedSettings(userId: string): UserSettings | null {
  const hit = settings.get(userId);
  if (!hit || hit.until < Date.now()) return null;
  return hit.value;
}

export function rememberSettings(value: UserSettings): void {
  prune(settings);
  settings.set(value.owner, { value, until: Date.now() + TTL });
}

export function forgetSettings(userId: string): void {
  settings.delete(userId);
}

/** Durée de validité restante d'un jeton (secondes), lue sans vérifier la signature. */
export function tokenSecondsLeft(token: string): number {
  try {
    const payload = JSON.parse(Buffer.from(token.split('.')[1] ?? '', 'base64url').toString('utf8')) as { exp?: number };
    return payload.exp ? payload.exp - Date.now() / 1000 : 0;
  } catch {
    return 0;
  }
}
