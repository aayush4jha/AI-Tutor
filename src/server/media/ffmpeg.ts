import { spawn } from "node:child_process";
import ffmpegPath from "ffmpeg-static";

export const SAMPLE_RATE = 24_000;

export function ffmpegBinary(): string {
  if (!ffmpegPath) throw new Error("ffmpeg binary not available for this platform");
  return ffmpegPath as unknown as string;
}

/** Runs ffmpeg, optionally piping `input` to stdin; resolves with stdout. Rejects with stderr on failure. */
export function ffmpeg(args: string[], input?: Buffer): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const child = spawn(ffmpegBinary(), ["-hide_banner", "-loglevel", "error", ...args], { stdio: ["pipe", "pipe", "pipe"] });
    const out: Buffer[] = [];
    const err: Buffer[] = [];
    child.stdout.on("data", (d: Buffer) => out.push(d));
    child.stderr.on("data", (d: Buffer) => err.push(d));
    child.on("error", reject);
    child.on("close", (code) => {
      if (code === 0) resolve(Buffer.concat(out));
      else reject(new Error(`ffmpeg exited with ${code}: ${Buffer.concat(err).toString().slice(0, 500)}`));
    });
    if (input) child.stdin.end(input);
    else child.stdin.end();
  });
}

/** Decodes any audio to 16-bit mono PCM at SAMPLE_RATE. */
export async function decodeToPcm(audio: Buffer): Promise<Int16Array> {
  const raw = await ffmpeg(["-i", "pipe:0", "-f", "s16le", "-acodec", "pcm_s16le", "-ac", "1", "-ar", String(SAMPLE_RATE), "pipe:1"], audio);
  return new Int16Array(raw.buffer, raw.byteOffset, Math.floor(raw.byteLength / 2));
}

export const msToSamples = (ms: number) => Math.round((ms / 1000) * SAMPLE_RATE);
export const samplesToMs = (samples: number) => Math.round((samples / SAMPLE_RATE) * 1000);
