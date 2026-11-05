export const SESSION_COOKIE = process.env.NODE_ENV === "production" ? "__Host-gurukul_session" : "gurukul_session";

export const sessionCookieOptions = (expiresAt: Date) => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  expires: expiresAt,
});
