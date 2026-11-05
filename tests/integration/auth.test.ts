import { eq } from "drizzle-orm";
import { beforeAll, describe, expect, it } from "vitest";
import { getConsentRequest, respondToConsent, signIn, signUp } from "@/server/auth/accounts";
import { validateSessionToken } from "@/server/auth/sessions";
import { getDb } from "@/server/db";
import { studentProfiles, users } from "@/server/db/schema";
import { type Email, setMailerForTesting } from "@/server/platform/mailer";
import { createTestDatabase } from "../support/test-db";

const sent: Email[] = [];
const meta = () => ({ ip: `10.0.0.${Math.floor(Math.random() * 250)}`, userAgent: "vitest" });

beforeAll(async () => {
  await createTestDatabase({ content: false });
  setMailerForTesting({ send: async (email) => void sent.push(email) });
});

describe("sign-up and sign-in", () => {
  it("creates an adult account with a working session and hashed password", async () => {
    const result = await signUp({ name: "Riya Verma", email: "Riya@Example.test", password: "a-strong-passphrase", dateOfBirth: "2005-03-02" }, meta());
    expect(result.consentRequired).toBe(false);
    const [user] = await getDb().select().from(users).where(eq(users.id, result.userId));
    expect(user!.email).toBe("riya@example.test");
    expect(user!.passwordHash).toMatch(/^scrypt\$/);
    expect(user!.passwordHash).not.toContain("a-strong-passphrase");
    const session = await validateSessionToken(result.session.token);
    expect(session?.user.id).toBe(result.userId);
  });

  it("does not reveal whether an email exists and rejects wrong passwords generically", async () => {
    await expect(signIn({ email: "riya@example.test", password: "wrong-password!" }, meta())).rejects.toThrow("Incorrect email or password.");
    await expect(signIn({ email: "nobody@example.test", password: "whatever-pass" }, meta())).rejects.toThrow("Incorrect email or password.");
    const ok = await signIn({ email: "RIYA@example.test", password: "a-strong-passphrase" }, meta());
    expect(ok.role).toBe("student");
  });

  it("rejects duplicate sign-ups and weak passwords", async () => {
    await expect(signUp({ name: "Riya", email: "riya@example.test", password: "a-strong-passphrase", dateOfBirth: "2005-03-02" }, meta())).rejects.toThrow(/couldn't create an account/);
    await expect(signUp({ name: "Short", email: "short@example.test", password: "short", dateOfBirth: "2005-03-02" }, meta())).rejects.toThrow();
  });

  it("rate-limits repeated failed sign-ins from one address", async () => {
    const m = { ip: "192.0.2.1", userAgent: "vitest" };
    for (let i = 0; i < 10; i++) await expect(signIn({ email: "riya@example.test", password: "nope-nope-nope" }, m)).rejects.toThrow();
    await expect(signIn({ email: "riya@example.test", password: "a-strong-passphrase" }, m)).rejects.toThrow(/Too many attempts/);
  });
});

describe("guardian consent for minors", () => {
  it("requires a guardian email that differs from the student's", async () => {
    const dob = `${new Date().getUTCFullYear() - 15}-06-15`;
    await expect(signUp({ name: "Kid", email: "kid@example.test", password: "a-strong-passphrase", dateOfBirth: dob }, meta())).rejects.toThrow(/guardian/);
    await expect(
      signUp({ name: "Kid", email: "kid@example.test", password: "a-strong-passphrase", dateOfBirth: dob, guardianEmail: "kid@example.test" }, meta()),
    ).rejects.toThrow(/not your own/);
  });

  it("keeps the account pending until the guardian approves via the emailed link", async () => {
    const dob = `${new Date().getUTCFullYear() - 16}-01-10`;
    const result = await signUp(
      { name: "Arjun Mehta", email: "arjun@example.test", password: "a-strong-passphrase", dateOfBirth: dob, guardianEmail: "parent@example.test" },
      meta(),
    );
    expect(result.consentRequired).toBe(true);
    const email = sent.find((e) => e.to === "parent@example.test");
    expect(email?.text).toContain("/consent/");
    const token = email!.text.match(/\/consent\/([A-Za-z0-9_-]+)/)![1]!;

    const [before] = await getDb().select().from(studentProfiles).where(eq(studentProfiles.userId, result.userId));
    expect(before!.guardianConsentStatus).toBe("pending");
    expect(await getConsentRequest(token)).toMatchObject({ studentFirstName: "Arjun" });

    await respondToConsent(token, "grant");
    const [after] = await getDb().select().from(studentProfiles).where(eq(studentProfiles.userId, result.userId));
    expect(after!.guardianConsentStatus).toBe("granted");
    // Links are single-use.
    await expect(respondToConsent(token, "decline")).rejects.toThrow(/expired or was already used/);
    expect(await getConsentRequest(token)).toBeNull();
  });
});
