import { createHmac, timingSafeEqual } from "node:crypto";
import { env } from "@/server/platform/env";

/** Short-lived signed token authorising the headless exporter to load a lecture's render page. */
export function signRenderToken(versionId: string, ttlMs = 30 * 60 * 1000) {
  return renderTokenWith(env().APP_SECRET, versionId, Date.now() + ttlMs);
}

/** The token format, given the secret explicitly (the E2E suite signs with the test server's secret). */
export function renderTokenWith(secret: string, versionId: string, exp: number) {
  return `${exp}.${createHmac("sha256", secret).update(`render:${versionId}:${exp}`).digest("base64url")}`;
}

export function verifyRenderToken(versionId: string, token: string | undefined) {
  if (!token) return false;
  const [expRaw, mac] = token.split(".");
  const exp = Number(expRaw);
  if (!mac || !Number.isFinite(exp) || exp < Date.now()) return false;
  const expected = createHmac("sha256", env().APP_SECRET).update(`render:${versionId}:${exp}`).digest();
  const given = Buffer.from(mac, "base64url");
  return given.length === expected.length && timingSafeEqual(given, expected);
}
