import 'server-only';

/**
 * Best-effort, per-server-instance attempt limiter (sliding window). Combined with
 * scrypt's cost and single-use emailed links, it makes online guessing impractical.
 */
export function createThrottle(maxAttempts: number, windowMs: number) {
  const attempts = new Map<string, number[]>();

  function recent(key: string): number[] {
    const cutoff = Date.now() - windowMs;
    const list = (attempts.get(key) ?? []).filter((time) => time > cutoff);
    if (list.length > 0) attempts.set(key, list);
    else attempts.delete(key);
    return list;
  }

  return {
    isLimited: (key: string) => recent(key).length >= maxAttempts,
    record: (key: string) => {
      attempts.set(key, [...recent(key), Date.now()]);
    },
    reset: (key: string) => {
      attempts.delete(key);
    },
  };
}
