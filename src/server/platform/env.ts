import { z } from "zod";

const boolFromString = z
  .enum(["true", "false", "1", "0"])
  .transform((v) => v === "true" || v === "1");

const EnvSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  DATABASE_URL: z.string().min(1).default("pglite://.data/pglite"),
  APP_URL: z.url().default("http://localhost:3000"),
  APP_NAME: z.string().min(1).default("GURUKUL AI"),
  DEMO_MODE: boolFromString.default(false),
  ANTHROPIC_API_KEY: z.string().optional(),
  AI_PROVIDER: z.enum(["anthropic"]).default("anthropic"),
  AI_MODEL_TUTOR: z.string().min(1).default("claude-opus-5-5"),
  AI_MODEL_FAST: z.string().min(1).default("claude-haiku-5-5"),
  AI_DAILY_DOUBT_LIMIT: z.coerce.number().int().min(0).default(25),
  UPLOAD_DIR: z.string().min(1).default(".data/uploads"),
  REQUIRE_GUARDIAN_CONSENT_FOR_MINORS: boolFromString.default(true),
  REQUIRE_SEPARATE_REVIEWER: boolFromString.default(true),
  /** Lecture narration voice. "macos" uses the system `say` voices (development only). */
  TTS_PROVIDER: z.enum(["macos", "none"]).default(process.platform === "darwin" ? "macos" : "none"),
  TTS_VOICE: z.string().min(1).default("Aman"),
  TTS_RATE: z.coerce.number().int().min(120).max(240).default(175),
  /** "inline" runs background jobs inside the web server process; "off" leaves them to `npm run worker`. */
  JOB_RUNNER: z.enum(["inline", "off"]).default("inline"),
  /** Signs short-lived tokens (e.g. lecture render pages). Must be set to a long random value in production. */
  APP_SECRET: z.string().min(16).default("development-only-secret-change-me"),
});

export type Env = z.infer<typeof EnvSchema>;

let cached: Env | undefined;

/** Validated environment. Throws with a readable message on misconfiguration. */
export function env(): Env {
  if (cached) return cached;
  const parsed = EnvSchema.safeParse(
    Object.fromEntries(Object.entries(process.env).filter(([, v]) => v !== "")),
  );
  if (!parsed.success) {
    const issues = parsed.error.issues.map((i) => `  - ${i.path.join(".")}: ${i.message}`).join("\n");
    throw new Error(`Invalid environment configuration:\n${issues}`);
  }
  if (parsed.data.NODE_ENV === "production" && parsed.data.APP_SECRET === "development-only-secret-change-me") {
    throw new Error("Invalid environment configuration:\n  - APP_SECRET must be set in production");
  }
  cached = parsed.data;
  return cached;
}

/** For tests: override selected values. */
export function overrideEnvForTesting(values: Partial<Env>) {
  cached = { ...env(), ...values };
}
