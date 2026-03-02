import { env } from "@/server/config/env";
import { RateLimitError } from "@/server/lib/errors";

const globalStore = globalThis;
const bucketStore = globalStore.__seoRateLimitStore || new Map();

if (!globalStore.__seoRateLimitStore) {
  globalStore.__seoRateLimitStore = bucketStore;
}

function getClientIp(request) {
  const forwardedFor = request.headers.get("x-forwarded-for");

  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }

  return request.headers.get("x-real-ip") || "unknown";
}

export function enforceRateLimit(request, policy, routeKey) {
  const config = env.rateLimit[policy];
  const clientIp = getClientIp(request);
  const bucketKey = `${policy}:${routeKey}:${clientIp}`;
  const now = Date.now();
  const bucket = bucketStore.get(bucketKey);

  if (!bucket || bucket.expiresAt <= now) {
    bucketStore.set(bucketKey, {
      count: 1,
      expiresAt: now + config.windowMs,
    });
    return;
  }

  if (bucket.count >= config.max) {
    const retryAfter = Math.max(1, Math.ceil((bucket.expiresAt - now) / 1000));
    throw new RateLimitError("For mange foresporsler. Prov igjen senere.", { retryAfter });
  }

  bucket.count += 1;
}
