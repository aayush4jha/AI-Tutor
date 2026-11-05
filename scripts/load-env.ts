import nextEnv from "@next/env";

// Same .env loading rules as `next dev` / `next start`.
nextEnv.loadEnvConfig(process.cwd(), process.env.NODE_ENV !== "production");
