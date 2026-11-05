import { AppError } from "./errors";

export interface RateLimiter {
  /** Records a hit; throws RATE_LIMITED when `limit` hits occur within `windowMs`. */
  consume(key: string, limit: number, windowMs: number): void;
  reset(key: string): void;
}

/**
 * Fixed-window limiter held in process memory. Correct for a single instance;
 * replace with a Redis implementation of `RateLimiter` before running several instances.
 */
class MemoryRateLimiter implements RateLimiter {
  private windows = new Map<string, { count: number; resetAt: number }>();

  consume(key: string, limit: number, windowMs: number) {
    const now = Date.now();
    if (this.windows.size > 50_000) this.sweep(now);
    const current = this.windows.get(key);
    if (!current || current.resetAt <= now) {
      this.windows.set(key, { count: 1, resetAt: now + windowMs });
      return;
    }
    current.count += 1;
    if (current.count > limit) {
      const retryAfterSeconds = Math.ceil((current.resetAt - now) / 1000);
      throw new AppError("RATE_LIMITED", "Too many attempts. Please wait a moment and try again.", {
        retryAfterSeconds,
      });
    }
  }

  reset(key: string) {
    this.windows.delete(key);
  }

  private sweep(now: number) {
    for (const [key, value] of this.windows) if (value.resetAt <= now) this.windows.delete(key);
  }
}

const globalForLimiter = globalThis as unknown as { __gurukulLimiter?: RateLimiter };
export const rateLimiter: RateLimiter = (globalForLimiter.__gurukulLimiter ??= new MemoryRateLimiter());
