import { createHash, randomUUID } from "node:crypto";
import { and, eq } from "drizzle-orm";
import type { ImageMediaType } from "@/server/ai/types";
import { getDb } from "@/server/db";
import { uploads } from "@/server/db/schema";
import { invalid, notFound } from "@/server/platform/errors";
import { getStorage } from "@/server/platform/storage";

export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

/** Identify an image by its magic bytes — never trust the browser-supplied MIME type. */
export function sniffImageType(bytes: Buffer): { mime: ImageMediaType; ext: string } | null {
  if (bytes.length >= 8 && bytes.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return { mime: "image/png", ext: "png" };
  if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return { mime: "image/jpeg", ext: "jpg" };
  if (bytes.length >= 12 && bytes.subarray(0, 4).toString("ascii") === "RIFF" && bytes.subarray(8, 12).toString("ascii") === "WEBP") return { mime: "image/webp", ext: "webp" };
  if (bytes.length >= 6 && ["GIF87a", "GIF89a"].includes(bytes.subarray(0, 6).toString("ascii"))) return { mime: "image/gif", ext: "gif" };
  return null;
}

export async function saveDoubtImage(userId: string, bytes: Buffer) {
  if (bytes.length === 0) throw invalid("The image is empty.");
  if (bytes.length > MAX_IMAGE_BYTES) throw invalid("Images must be 5 MB or smaller.");
  const type = sniffImageType(bytes);
  if (!type) throw invalid("Upload a PNG, JPEG, WebP or GIF image.");
  const key = `doubts/${userId}/${randomUUID()}.${type.ext}`;
  await getStorage().put(key, bytes);
  const [row] = await getDb()
    .insert(uploads)
    .values({
      userId,
      purpose: "doubt_image",
      mimeType: type.mime,
      byteSize: bytes.length,
      sha256: createHash("sha256").update(bytes).digest("hex"),
      storageKey: key,
    })
    .returning({ id: uploads.id });
  return { uploadId: row!.id, mimeType: type.mime };
}

/** Reads an upload, enforcing ownership. Same error for "missing" and "not yours". */
export async function readUpload(userId: string, uploadId: string) {
  const [row] = await getDb()
    .select()
    .from(uploads)
    .where(and(eq(uploads.id, uploadId), eq(uploads.userId, userId)))
    .limit(1);
  if (!row) throw notFound("File");
  return { bytes: await getStorage().get(row.storageKey), mimeType: row.mimeType as ImageMediaType };
}
