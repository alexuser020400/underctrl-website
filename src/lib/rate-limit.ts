/**
 * Small in-memory limiter. Addresses live only in the server's memory and are
 * never written anywhere. Each serverless instance counts separately, so this
 * slows down repeated submissions; it does not replace a firewall rule.
 */
export function createRateLimiter({
  limit,
  windowMs,
}: {
  limit: number;
  windowMs: number;
}) {
  const hits = new Map<string, number[]>();

  return function isAllowed(key: string, now = Date.now()): boolean {
    for (const [storedKey, times] of hits) {
      const recent = times.filter((time) => now - time < windowMs);
      if (recent.length > 0) hits.set(storedKey, recent);
      else hits.delete(storedKey);
    }

    const times = hits.get(key) ?? [];
    if (times.length >= limit) return false;

    hits.set(key, [...times, now]);
    return true;
  };
}
