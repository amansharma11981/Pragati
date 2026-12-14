import Redis from "ioredis";
import { requireServerEnv } from "@/lib/env";

const globalForRedis = globalThis as unknown as {
  redisClient?: Redis;
};

export function getRedisClient(): Redis {
  if (globalForRedis.redisClient) {
    return globalForRedis.redisClient;
  }

  const redisUrl = requireServerEnv("REDIS_URL");
  const client = new Redis(redisUrl, {
    maxRetriesPerRequest: 3,
    enableReadyCheck: true,
    lazyConnect: true,
  });

  if (process.env.NODE_ENV !== "production") {
    globalForRedis.redisClient = client;
  }

  return client;
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetAfterSeconds: number;
}

export async function checkSlidingWindowRateLimit(
  key: string,
  limit: number,
  windowSeconds: number,
): Promise<RateLimitResult> {
  const redis = getRedisClient();
  const now = Date.now();
  const windowStart = now - windowSeconds * 1000;
  const member = `${now}-${Math.random().toString(36).slice(2, 10)}`;

  const pipeline = redis.multi();
  pipeline.zremrangebyscore(key, 0, windowStart);
  pipeline.zadd(key, now, member);
  pipeline.zcard(key);
  pipeline.expire(key, windowSeconds);

  const results = await pipeline.exec();
  const count = Number(results?.[2]?.[1] ?? 0);

  return {
    allowed: count <= limit,
    remaining: Math.max(0, limit - count),
    resetAfterSeconds: windowSeconds,
  };
}
