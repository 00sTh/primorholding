type Bucket = { count: number; resetAt: number };

const store = new Map<string, Bucket>();

/**
 * In-memory rate limiter keyed by an arbitrary identifier (e.g. IP + action).
 * Returns true when the request is rate-limited (over the limit within the window).
 */
export function isRateLimited(
  key: string,
  limit: number,
  windowMs: number
): boolean {
  const now = Date.now();
  const bucket = store.get(key);

  if (!bucket || now >= bucket.resetAt) {
    store.set(key, { count: 1, resetAt: now + windowMs });
    return false;
  }

  bucket.count += 1;
  return bucket.count > limit;
}

/** Best-effort client IP from the x-forwarded-for header. */
export function ipFromHeaders(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]!.trim();
  }
  return "unknown";
}

export const RATE_LIMITS = {
  login: { limit: 5, windowMs: 15 * 60 * 1000 }, // 5 / 15min
  lead: { limit: 3, windowMs: 60 * 60 * 1000 }, // 3 / 1h
} as const;
