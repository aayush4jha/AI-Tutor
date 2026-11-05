import { getCurrentUser } from "@/server/auth/current-user";
import { HTTP_STATUS, isAppError } from "@/server/platform/errors";
import { saveLectureProgress } from "@/server/lectures/service";
import { ZodError } from "zod";

/** Resume position updates. A route (not a server action) so the browser can send it with keepalive on page exit. */
export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user || user.role !== "student") return Response.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const result = await saveLectureProgress(user.id, await request.json());
    return Response.json(result);
  } catch (error) {
    if (error instanceof ZodError || error instanceof SyntaxError) return Response.json({ error: "Invalid request" }, { status: 400 });
    if (isAppError(error)) return Response.json({ error: error.message }, { status: HTTP_STATUS[error.code] });
    throw error;
  }
}
