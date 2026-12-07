/**
 * Cache en mémoire d'une instance serveur, réservé au catalogue articles/fiches.
 * Ne jamais l'utiliser pour l'index des professionnels ni pour des droits d'accès.
 */
export function createSitemapContentCache<T>(
  load: () => Promise<T>,
  ttlMs = 60_000,
  now: () => number = Date.now,
): () => Promise<T> {
  let value: T | undefined;
  let expiresAt = 0;
  let pending: Promise<T> | undefined;

  return () => {
    if (pending) return pending;
    if (value !== undefined && now() < expiresAt) {
      return Promise.resolve(value);
    }
    value = undefined;
    expiresAt = 0;
    pending = Promise.resolve().then(load).then(next => {
      value = next;
      expiresAt = now() + ttlMs;
      return next;
    }).finally(() => {
      pending = undefined;
    });
    return pending;
  };
}
