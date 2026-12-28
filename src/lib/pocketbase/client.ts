import PocketBase, { ClientResponseError } from 'pocketbase';
import type { CollectionMap, CollectionName } from '@/types/models';
import { idb } from '@/lib/offline/idb';
import { $sync, patchSync } from '@/stores/sync';

let instance: PocketBase | null = null;

/**
 * Adresse de PocketBase pour le navigateur : d'abord celle donnée par le serveur
 * (balise meta, lue à l'exécution), sinon celle du build.
 */
function resolvePbUrl(): string {
  const fromServer = typeof document !== 'undefined' ? document.querySelector<HTMLMetaElement>('meta[name="rozana-pb-url"]')?.content : undefined;
  return fromServer || import.meta.env.PUBLIC_PB_URL || import.meta.env.PUBLIC_POCKETBASE_URL || 'http://127.0.0.1:8090';
}

/** Client PocketBase du navigateur : jeton lu dans le cookie posé par le serveur. */
export function pb(): PocketBase {
  if (instance) return instance;
  instance = new PocketBase(resolvePbUrl());
  instance.autoCancellation(false);
  // Jamais d'attente infinie : au-delà de 15 s, la requête est abandonnée
  // (elle est alors traitée comme hors ligne et mise en file d'attente).
  instance.beforeSend = (url, options) => ({ url, options: { ...options, signal: options.signal ?? AbortSignal.timeout(15_000) } });
  if (typeof document !== 'undefined') instance.authStore.loadFromCookie(document.cookie, 'pb_auth');
  return instance;
}

export function currentUserId(): string {
  const id = pb().authStore.record?.id;
  if (!id) throw new Error('not_authenticated');
  return id;
}

export type Draft<K extends CollectionName> = Partial<Omit<CollectionMap[K], 'id' | 'owner' | 'created' | 'updated'>>;

/** Erreur signalant qu'une modification a été mise en file d'attente (hors ligne). */
export class QueuedOffline extends Error {
  constructor() {
    super('queued_offline');
  }
}

interface OutboxItem {
  seq?: number;
  op: 'create' | 'update' | 'delete';
  collection: CollectionName;
  id?: string;
  data?: Record<string, unknown>;
  /** `updated` de l'enregistrement au moment de la modification (détection de conflit). */
  base?: string;
  at: string;
}

export interface Conflict {
  seq?: number;
  collection: CollectionName;
  id: string;
  title: string;
  local: Record<string, unknown>;
  at: string;
}

const isNetworkError = (e: unknown) => e instanceof ClientResponseError && e.status === 0;
const offline = () => typeof navigator !== 'undefined' && navigator.onLine === false;

/** Prévient les îlots qu'une collection a changé (ils rechargent leurs listes). */
export function emitChanged(name: CollectionName): void {
  if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('rozana:changed', { detail: name }));
}

async function enqueue(item: OutboxItem): Promise<never> {
  await idb.add('outbox', item);
  await refreshCounts();
  throw new QueuedOffline();
}

export async function createRecord<K extends CollectionName>(name: K, data: Draft<K>): Promise<CollectionMap[K]> {
  const payload = { ...data, owner: currentUserId() };
  const item: OutboxItem = { op: 'create', collection: name, data: payload, at: new Date().toISOString() };
  if (offline()) return enqueue(item);
  try {
    const rec = await pb().collection(name).create<CollectionMap[K]>(payload);
    emitChanged(name);
    return rec;
  } catch (e) {
    if (isNetworkError(e)) return enqueue(item);
    throw e;
  }
}

export async function updateRecord<K extends CollectionName>(name: K, id: string, data: Draft<K>, base?: string): Promise<CollectionMap[K]> {
  const item: OutboxItem = { op: 'update', collection: name, id, data: data as Record<string, unknown>, at: new Date().toISOString(), ...(base ? { base } : {}) };
  if (offline()) return enqueue(item);
  try {
    const rec = await pb().collection(name).update<CollectionMap[K]>(id, data);
    emitChanged(name);
    return rec;
  } catch (e) {
    if (isNetworkError(e)) return enqueue(item);
    throw e;
  }
}

export async function deleteRecord(name: CollectionName, id: string): Promise<void> {
  const item: OutboxItem = { op: 'delete', collection: name, id, at: new Date().toISOString() };
  if (offline()) return enqueue(item);
  try {
    await pb().collection(name).delete(id);
    emitChanged(name);
  } catch (e) {
    if (isNetworkError(e)) return enqueue(item);
    throw e;
  }
}

// ── Lecture groupée ─────────────────────────────────────────────
// Toutes les lectures lancées dans le même instant partent en UNE requête
// vers /api/lists (le serveur parle à PocketBase en local, sur le VPS).
interface PendingQuery {
  collection: CollectionName;
  filter?: string;
  sort?: string;
  resolve: (items: unknown[]) => void;
  reject: (e: unknown) => void;
}
let queue: PendingQuery[] = [];
let timer: ReturnType<typeof setTimeout> | null = null;

async function flushQueue(): Promise<void> {
  const batch = queue;
  queue = [];
  timer = null;
  try {
    const res = await fetch('/api/lists', {
      method: 'POST',
      signal: AbortSignal.timeout(20_000),
      headers: { 'content-type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify({ queries: batch.map(({ collection, filter, sort }) => ({ collection, ...(filter ? { filter } : {}), ...(sort ? { sort } : {}) })) }),
    });
    if (res.status === 401) throw new ClientResponseError({ status: 401 });
    if (!res.ok) throw new ClientResponseError({ status: res.status });
    const body = (await res.json()) as { results: Array<{ items?: unknown[]; error?: number }> };
    batch.forEach((q, i) => {
      const r = body.results[i];
      if (r?.items) q.resolve(r.items);
      else q.reject(new ClientResponseError({ status: r?.error ?? 500 }));
    });
  } catch (e) {
    // Échec réseau (fetch rejeté) → statut 0, comme le SDK PocketBase.
    const err = e instanceof ClientResponseError ? e : new ClientResponseError({ status: 0 });
    batch.forEach((q) => q.reject(err));
  }
}

function queuedList(collection: CollectionName, options: { filter?: string; sort?: string }): Promise<unknown[]> {
  return new Promise((resolve, reject) => {
    queue.push({ collection, ...options, resolve, reject });
    if (queue.length >= 40) {
      if (timer) clearTimeout(timer);
      void flushQueue();
    } else if (!timer) timer = setTimeout(() => void flushQueue(), 15);
  });
}

/** Liste : serveur si possible (et copie locale), sinon dernière copie synchronisée. */
export async function listRecords<K extends CollectionName>(name: K, options: { filter?: string; sort?: string } = {}): Promise<CollectionMap[K][]> {
  const key = `${pb().authStore.record?.id ?? 'anon'}:${name}:${JSON.stringify(options)}`;
  try {
    if (offline()) throw new ClientResponseError({ status: 0 });
    const data = (await queuedList(name, options)) as CollectionMap[K][];
    void idb.put('cache', { data, at: Date.now() }, key).catch(() => undefined);
    if ($sync.get().stale) patchSync({ stale: false });
    return data;
  } catch (e) {
    if (!isNetworkError(e)) throw e;
    const cached = await idb.get<{ data: CollectionMap[K][] }>('cache', key).catch(() => undefined);
    if (cached) {
      patchSync({ stale: true, online: false });
      return cached.data;
    }
    throw e;
  }
}

export async function refreshCounts(): Promise<void> {
  try {
    const [out, conf] = await Promise.all([idb.all<OutboxItem>('outbox'), idb.all<Conflict>('conflicts')]);
    patchSync({ pending: out?.length ?? 0, conflicts: conf?.length ?? 0 });
  } catch {
    /* IndexedDB indisponible (navigation privée…) */
  }
}

let flushing = false;
/** Envoie la file hors ligne, dans l'ordre. Conflit → conservé pour décision. */
export async function flushOutbox(): Promise<{ sent: number; conflicts: number }> {
  if (flushing || offline()) return { sent: 0, conflicts: 0 };
  const items = (await idb.all<OutboxItem>('outbox').catch(() => [])) ?? [];
  if (!items.length) return { sent: 0, conflicts: 0 };
  flushing = true;
  patchSync({ syncing: true });
  let sent = 0;
  let conflicts = 0;
  const changed = new Set<CollectionName>();
  try {
    for (const it of items) {
      try {
        if (it.op === 'create') await pb().collection(it.collection).create(it.data ?? {});
        else if (it.op === 'delete') {
          await pb()
            .collection(it.collection)
            .delete(it.id!)
            .catch((e) => {
              if (!(e instanceof ClientResponseError && e.status === 404)) throw e;
            });
        } else {
          const server = await pb().collection(it.collection).getOne(it.id!).catch(() => null);
          if (server && it.base && server.updated !== it.base) {
            const conflict: Conflict = { collection: it.collection, id: it.id!, title: String(server.title ?? server.name ?? server.label ?? it.id), local: it.data ?? {}, at: it.at };
            await idb.add('conflicts', conflict);
            conflicts++;
          } else if (server) await pb().collection(it.collection).update(it.id!, it.data ?? {});
        }
        await idb.delete('outbox', it.seq!);
        changed.add(it.collection);
        sent++;
      } catch (e) {
        if (isNetworkError(e)) break; // toujours hors ligne : on réessaiera
        // Erreur définitive (validation, droits) : retirée pour ne pas bloquer la file.
        console.error('[rozana] modification hors ligne rejetée', it, e);
        await idb.delete('outbox', it.seq!);
      }
    }
  } finally {
    flushing = false;
    patchSync({ syncing: false });
    await refreshCounts();
    changed.forEach(emitChanged);
  }
  return { sent, conflicts };
}

export async function listConflicts(): Promise<Conflict[]> {
  return (await idb.all<Conflict>('conflicts')) ?? [];
}

/** Résout un conflit : appliquer ma version locale, ou garder celle du serveur. */
export async function resolveConflict(c: Conflict, keep: 'mine' | 'server'): Promise<void> {
  if (keep === 'mine') await pb().collection(c.collection).update(c.id, c.local);
  await idb.delete('conflicts', c.seq!);
  await refreshCounts();
  emitChanged(c.collection);
}

/** Message d'erreur lisible (clé i18n) à partir d'une erreur PocketBase. */
export function errorKey(err: unknown): 'errors.offline' | 'errors.session' | 'errors.validation' | 'errors.forbidden' | 'errors.generic' {
  if (err instanceof ClientResponseError) {
    if (err.status === 0) return 'errors.offline';
    if (err.status === 401) return 'errors.session';
    if (err.status === 403 || err.status === 404) return 'errors.forbidden';
    if (err.status === 400) return 'errors.validation';
  }
  if (err instanceof Error && err.message === 'not_authenticated') return 'errors.session';
  if (err instanceof Error && 'status' in err && (err as { status: number }).status === 400) return 'errors.validation';
  return 'errors.generic';
}
