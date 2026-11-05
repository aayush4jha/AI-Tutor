import { handleDoubtRequest } from "./handler";

export const maxDuration = 300;

export async function POST(request: Request) {
  return handleDoubtRequest(request, null);
}
