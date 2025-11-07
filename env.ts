import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const env = createEnv({
  server: {
    RETURNS_API_KEY: z.string().min(1),
    RETURNS_API_PASSWORD: z.string().min(1),
    NODE_ENV: z
      .enum(["development", "test", "production"])
      .default("development"),
  },
  client: {
  },
  runtimeEnv: {
    RETURNS_API_KEY: process.env.RETURNS_API_KEY,
    RETURNS_API_PASSWORD: process.env.RETURNS_API_PASSWORD,
    NODE_ENV: process.env.NODE_ENV,
  },
  skipValidation: !!process.env.SKIP_ENV_VALIDATION,
  emptyStringAsUndefined: true,
});

