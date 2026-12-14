import { z } from "zod";

const publicEnvSchema = z.object({
  NEXT_PUBLIC_APP_NAME: z.string().min(1).default("LearnTrack"),
  NEXT_PUBLIC_APP_URL: z.string().url().default("http://localhost:3000"),
});

const serverEnvSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  DATABASE_URL: z.string().min(1).optional(),
  REDIS_URL: z.string().min(1).optional(),
  AUTH_SESSION_SECRET: z.string().min(32).optional(),
  AUTH_SESSION_TTL_SECONDS: z.coerce.number().int().positive().default(604800),
  CRON_SECRET: z.string().min(16).optional(),
  YOUTUBE_API_KEY: z.string().min(1).optional(),
  YOUTUBE_API_QUOTA_DAILY_LIMIT: z.coerce.number().int().positive().default(10000),
  RESEND_API_KEY: z.string().min(1).optional(),
  EMAIL_FROM: z.string().min(1).default("LearnTrack <noreply@example.com>"),
  ADMIN_EMAILS: z.string().default(""),
});

export type PublicEnv = z.infer<typeof publicEnvSchema>;
export type ServerEnv = z.infer<typeof serverEnvSchema>;

export const publicEnv: PublicEnv = publicEnvSchema.parse({
  NEXT_PUBLIC_APP_NAME: process.env.NEXT_PUBLIC_APP_NAME,
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
});

let cachedServerEnv: ServerEnv | null = null;

export function getServerEnv(): ServerEnv {
  if (typeof window !== "undefined") {
    throw new Error("getServerEnv() must never be called in browser/client code.");
  }

  if (cachedServerEnv) {
    return cachedServerEnv;
  }

  cachedServerEnv = serverEnvSchema.parse(process.env);
  return cachedServerEnv;
}

type RequiredServerEnvKey =
  | "DATABASE_URL"
  | "REDIS_URL"
  | "AUTH_SESSION_SECRET"
  | "CRON_SECRET"
  | "YOUTUBE_API_KEY"
  | "RESEND_API_KEY";

export function requireServerEnv(key: RequiredServerEnvKey): string {
  const env = getServerEnv();
  const value = env[key];
  if (!value) {
    throw new Error(`Missing required server environment variable: ${key}`);
  }
  return value;
}

export function getAdminEmailAllowlist(): string[] {
  const raw = getServerEnv().ADMIN_EMAILS;
  return raw
    .split(",")
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean);
}
