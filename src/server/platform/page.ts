import "server-only";
import { notFound } from "next/navigation";
import { isAppError } from "./errors";

/** Resolves a service call for a page, turning NOT_FOUND into Next's 404. */
export async function orNotFound<T>(promise: Promise<T>): Promise<T> {
  try {
    return await promise;
  } catch (error) {
    if (isAppError(error) && error.code === "NOT_FOUND") notFound();
    throw error;
  }
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Route params that should be ids: anything else is a 404, never a database error. */
export function assertUuid(value: string) {
  if (!UUID.test(value)) notFound();
}
