import "server-only";
import { unstable_rethrow } from "next/navigation";
import { ZodError } from "zod";
import { isAppError } from "./errors";
import { logger } from "./logger";

export type ActionResult<T = undefined> =
  | { ok: true; data: T; message?: string }
  | { ok: false; error: string; fieldErrors?: Record<string, string[]>; details?: Record<string, unknown> };

export const initialActionState = { ok: true, data: undefined } as ActionResult<undefined>;

/**
 * Runs a server action body and converts expected failures into a serialisable result. Redirects and
 * not-found signals are re-thrown for Next.js; unexpected errors are logged and replaced with a generic message.
 */
export async function runAction<T>(fn: () => Promise<T>, successMessage?: string): Promise<ActionResult<T>> {
  try {
    return { ok: true, data: await fn(), message: successMessage };
  } catch (error) {
    unstable_rethrow(error);
    if (error instanceof ZodError) {
      const fieldErrors: Record<string, string[]> = {};
      for (const issue of error.issues) {
        const key = issue.path.join(".") || "form";
        (fieldErrors[key] ??= []).push(issue.message);
      }
      return { ok: false, error: "Please check the highlighted fields.", fieldErrors };
    }
    if (isAppError(error)) return { ok: false, error: error.message, details: error.details };
    logger.error("action.unexpected_error", { error });
    return { ok: false, error: "Something went wrong on our side. Please try again." };
  }
}
