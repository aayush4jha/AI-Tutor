import { type ObjectStorage, setStorageForTesting } from "@/server/platform/storage";

/** In-memory object storage for tests. */
export function useMemoryStorage() {
  const files = new Map<string, Buffer>();
  const storage: ObjectStorage = {
    put: async (k, b) => void files.set(k, b),
    get: async (k) => {
      const f = files.get(k);
      if (!f) throw new Error(`missing ${k}`);
      return f;
    },
    delete: async (k) => void files.delete(k),
    exists: async (k) => files.has(k),
  };
  setStorageForTesting(storage);
  return files;
}
