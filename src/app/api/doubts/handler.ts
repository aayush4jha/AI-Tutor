import "server-only";
import { getCurrentUser } from "@/server/auth/current-user";
import { AppError, HTTP_STATUS, isAppError } from "@/server/platform/errors";
import { logger } from "@/server/platform/logger";
import { askDoubt, type DoubtStreamEvent } from "@/server/tutoring/doubts";
import { MAX_IMAGE_BYTES } from "@/server/tutoring/uploads";
import { ZodError } from "zod";

function errorResponse(error: unknown) {
  if (error instanceof ZodError) {
    return Response.json({ error: error.issues[0]?.message ?? "Invalid request." }, { status: 400 });
  }
  if (isAppError(error)) return Response.json({ error: error.message, details: error.details }, { status: HTTP_STATUS[error.code] });
  logger.error("doubt.request_failed", { error });
  return Response.json({ error: "Something went wrong on our side. Please try again." }, { status: 500 });
}

/**
 * POST multipart (text, answerMode, topicId?, questionId?, image?) → NDJSON stream of DoubtStreamEvent.
 * Validation, quota and configuration errors return a JSON error with a proper status before streaming starts.
 */
export async function handleDoubtRequest(request: Request, sessionId: string | null) {
  const user = await getCurrentUser();
  if (!user) return errorResponse(new AppError("UNAUTHENTICATED", "Please sign in."));
  const consent = user.profile?.guardianConsentStatus;
  if (user.role !== "student" || !user.profile?.onboardingCompletedAt || consent === "pending" || consent === "revoked") {
    return errorResponse(new AppError("FORBIDDEN", "The AI tutor is available to students with an active account."));
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return errorResponse(new AppError("VALIDATION", "Malformed request."));
  }
  const file = form.get("image");
  let image: Buffer | null = null;
  if (file instanceof File && file.size > 0) {
    if (file.size > MAX_IMAGE_BYTES) return errorResponse(new AppError("VALIDATION", "Images must be 5 MB or smaller."));
    image = Buffer.from(await file.arrayBuffer());
  }
  const field = (name: string) => {
    const v = form.get(name);
    return typeof v === "string" && v.trim() ? v.trim() : undefined;
  };
  const input = {
    text: field("text") ?? "",
    answerMode: field("answerMode") as never,
    topicId: field("topicId") ?? null,
    questionId: field("questionId") ?? null,
  };

  const encoder = new TextEncoder();
  let controller: ReadableStreamDefaultController<Uint8Array> | null = null;
  let clientGone = false;
  const stream = new ReadableStream<Uint8Array>({
    start(c) {
      controller = c;
    },
    cancel() {
      clientGone = true; // generation continues server-side and is persisted
    },
  });
  const write = (event: DoubtStreamEvent) => {
    if (clientGone || !controller) return;
    try {
      controller.enqueue(encoder.encode(`${JSON.stringify(event)}\n`));
    } catch {
      clientGone = true;
    }
  };

  let resolveStarted: (started: boolean) => void = () => {};
  const started = new Promise<boolean>((resolve) => (resolveStarted = resolve));
  let earlyError: unknown = null;
  let emitted = false;

  const run = askDoubt(user as Parameters<typeof askDoubt>[0], { sessionId, input, image }, (event) => {
    emitted = true;
    resolveStarted(true);
    write(event);
  }).catch((error) => {
    if (!emitted) {
      earlyError = error;
      resolveStarted(false);
      return;
    }
    logger.error("doubt.stream_failed", { error });
    write({ type: "error", message: "Something went wrong while saving the answer.", retryable: true });
  });

  if (!(await started)) return errorResponse(earlyError);
  void run.finally(() => {
    if (!clientGone) {
      try {
        controller?.close();
      } catch {
        /* already closed */
      }
    }
  });
  return new Response(stream, {
    headers: { "Content-Type": "application/x-ndjson; charset=utf-8", "Cache-Control": "no-store", "X-Accel-Buffering": "no" },
  });
}
