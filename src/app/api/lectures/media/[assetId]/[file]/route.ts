import { getCurrentUser } from "@/server/auth/current-user";
import { isAppError } from "@/server/platform/errors";
import { getStorage } from "@/server/platform/storage";
import { authorizeLectureAsset } from "@/server/lectures/service";
import { webmKeyFor } from "@/server/media/narration";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const FILES = { audio: "audio/mp4", "audio-webm": "audio/webm", captions: "text/vtt; charset=utf-8", video: "video/mp4" } as const;

/**
 * Lecture media with HTTP Range support (needed for seeking in <audio>/<video>). Published lectures are
 * available to any signed-in user; drafts only to staff. Asset ids are immutable, so responses cache well.
 */
export async function GET(request: Request, { params }: { params: Promise<{ assetId: string; file: string }> }) {
  const user = await getCurrentUser();
  if (!user) return new Response("Unauthorized", { status: 401 });
  const { assetId, file } = await params;
  if (!UUID.test(assetId) || !(file in FILES)) return new Response("Not found", { status: 404 });
  let key: string | null;
  try {
    const asset = await authorizeLectureAsset(user, assetId);
    key = file === "captions" ? asset.captionsKey : file === "audio-webm" && asset.storageKey ? webmKeyFor(asset.storageKey) : asset.storageKey;
    if ((file === "video") !== (asset.kind === "video")) key = null;
  } catch (error) {
    if (isAppError(error) && error.code === "NOT_FOUND") return new Response("Not found", { status: 404 });
    throw error;
  }
  if (!key) return new Response("Not found", { status: 404 });
  let bytes: Buffer;
  try {
    bytes = await getStorage().get(key);
  } catch {
    return new Response("Not found", { status: 404 });
  }
  const headers: Record<string, string> = {
    "Content-Type": FILES[file as keyof typeof FILES],
    "Accept-Ranges": "bytes",
    "Cache-Control": "private, max-age=31536000, immutable",
    "X-Content-Type-Options": "nosniff",
  };
  if (file === "video" && new URL(request.url).searchParams.has("download")) {
    headers["Content-Disposition"] = 'attachment; filename="lecture.mp4"';
  }
  const range = request.headers.get("range");
  const match = range && /^bytes=(\d*)-(\d*)$/.exec(range);
  if (match) {
    const size = bytes.length;
    let start = match[1] ? Number(match[1]) : size - Number(match[2]);
    let end = match[1] && match[2] ? Number(match[2]) : size - 1;
    if (!match[1] && !match[2]) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
    start = Math.max(0, start);
    end = Math.min(end, size - 1);
    if (start > end) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
    return new Response(new Uint8Array(bytes.subarray(start, end + 1)), {
      status: 206,
      headers: { ...headers, "Content-Range": `bytes ${start}-${end}/${size}`, "Content-Length": String(end - start + 1) },
    });
  }
  return new Response(new Uint8Array(bytes), { headers: { ...headers, "Content-Length": String(bytes.length) } });
}
