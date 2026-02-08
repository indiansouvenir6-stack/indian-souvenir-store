import { z } from "zod";

const schema = z.object({
  PORT: z.string().optional(),
  CORS_ORIGIN: z.string().default("http://localhost:5173"),

  JWT_ACCESS_SECRET: z.string().min(10),
  JWT_REFRESH_SECRET: z.string().min(10),
  JWT_ACCESS_TTL_MIN: z.string().default("15"),
  JWT_REFRESH_TTL_DAYS: z.string().default("14"),

  STRIPE_SECRET_KEY: z.string().min(10),
  STRIPE_WEBHOOK_SECRET: z.string().optional(),

  WEB_BASE_URL: z.string().default("http://localhost:5173")
});

export const env = schema.parse(process.env);

export const ACCESS_TTL_MIN = Number(env.JWT_ACCESS_TTL_MIN);
export const REFRESH_TTL_DAYS = Number(env.JWT_REFRESH_TTL_DAYS);
