import { handleDoubtRequest } from "../handler";

export const maxDuration = 300;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function POST(request: Request, { params }: { params: Promise<{ sessionId: string }> }) {
  const { sessionId } = await params;
  if (!UUID.test(sessionId)) return Response.json({ error: "Conversation not found." }, { status: 404 });
  return handleDoubtRequest(request, sessionId);
}
