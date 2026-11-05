import fs from "node:fs/promises";
import path from "node:path";
import { env } from "./env";

/** Object storage. Local disk in development; implement for S3/R2/Supabase Storage in production. */
export interface ObjectStorage {
  put(key: string, bytes: Buffer): Promise<void>;
  get(key: string): Promise<Buffer>;
  delete(key: string): Promise<void>;
  exists(key: string): Promise<boolean>;
}

const KEY_PATTERN = /^[a-z0-9-]+(?:\/[a-z0-9-]+)*\.[a-z0-9]+$/;

class LocalDiskStorage implements ObjectStorage {
  constructor(private readonly root: string) {}

  private resolve(key: string) {
    // Keys are generated server-side; reject anything else outright (no traversal, no absolute paths).
    if (!KEY_PATTERN.test(key)) throw new Error(`Invalid storage key: ${key}`);
    return path.join(this.root, key);
  }

  async put(key: string, bytes: Buffer) {
    const file = this.resolve(key);
    await fs.mkdir(path.dirname(file), { recursive: true });
    await fs.writeFile(file, bytes, { mode: 0o600 });
  }

  get(key: string) {
    return fs.readFile(this.resolve(key));
  }

  async delete(key: string) {
    await fs.rm(this.resolve(key), { force: true });
  }

  async exists(key: string) {
    try {
      await fs.access(this.resolve(key));
      return true;
    } catch {
      return false;
    }
  }
}

let storage: ObjectStorage | undefined;
export function getStorage(): ObjectStorage {
  storage ??= new LocalDiskStorage(path.resolve(process.cwd(), env().UPLOAD_DIR));
  return storage;
}
export function setStorageForTesting(s: ObjectStorage | undefined) {
  storage = s;
}
