import "server-only";

/**
 * Tiny in-memory TTL cache for data that is the same for every user (branch list, course list…).
 * It lives in the server process only; entries expire after `ttlMs`, so an admin edit shows up within seconds.
 * Concurrent misses share one load.
 */
const store = new Map<string, { at: number; value: unknown; pending?: Promise<unknown> }>();

export async function cached<T>(key: string, ttlMs: number, load: () => Promise<T>): Promise<T> {
  const hit = store.get(key);
  if (hit && Date.now() - hit.at < ttlMs) return hit.value as T;
  if (hit?.pending) return hit.pending as Promise<T>;

  const pending = load().then(
    (value) => {
      store.set(key, { at: Date.now(), value });
      return value;
    },
    (err) => {
      store.delete(key);
      throw err;
    },
  );
  store.set(key, { at: hit?.at ?? 0, value: hit?.value, pending });
  return pending;
}

export function clearCache(prefix = ""): void {
  for (const k of store.keys()) if (k.startsWith(prefix)) store.delete(k);
}
