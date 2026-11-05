import { execFile } from "node:child_process";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import { env } from "@/server/platform/env";

const run = promisify(execFile);

export type SynthesizedSpeech = { audio: Buffer; extension: string };

/** Text-to-speech behind a provider interface. Product code never calls a vendor directly. */
export interface SpeechSynthesizer {
  readonly id: string;
  readonly voice: string;
  /** "commercial" only for providers whose licence allows distributing the audio. */
  readonly licence: "commercial" | "development_only";
  isAvailable(): Promise<boolean>;
  synthesize(text: string): Promise<SynthesizedSpeech>;
}

/**
 * macOS `say` (offline). Apple licenses system voices for personal, non-commercial use, so audio from this
 * adapter is marked development-only. Use a licensed cloud voice for production.
 */
class MacSaySynthesizer implements SpeechSynthesizer {
  readonly id = "macos-say";
  readonly licence = "development_only" as const;
  constructor(
    readonly voice: string,
    private readonly rate: number,
  ) {}

  async isAvailable() {
    if (process.platform !== "darwin") return false;
    try {
      const { stdout } = await run("say", ["-v", "?"]);
      return stdout.split("\n").some((line) => line.startsWith(`${this.voice} `));
    } catch {
      return false;
    }
  }

  async synthesize(text: string): Promise<SynthesizedSpeech> {
    const dir = await fs.mkdtemp(path.join(os.tmpdir(), "gurukul-say-"));
    const file = path.join(dir, "cue.wav");
    try {
      // execFile passes text as an argument (no shell), so narration can't inject commands.
      await run("say", ["-v", this.voice, "-r", String(this.rate), "--file-format=WAVE", "--data-format=LEI16@24000", "-o", file, text]);
      return { audio: await fs.readFile(file), extension: "wav" };
    } finally {
      await fs.rm(dir, { recursive: true, force: true });
    }
  }
}

let override: SpeechSynthesizer | undefined;

export function getSpeechSynthesizer(): SpeechSynthesizer | null {
  if (override) return override;
  const e = env();
  if (e.TTS_PROVIDER === "macos") return new MacSaySynthesizer(e.TTS_VOICE, e.TTS_RATE);
  return null;
}

export function setSpeechSynthesizerForTesting(s: SpeechSynthesizer | undefined) {
  override = s;
}
