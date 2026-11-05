import { AppError, forbidden } from "@/server/platform/errors";

export type Role = "student" | "parent" | "educator" | "reviewer" | "admin";

export type Permission =
  | "learn"
  | "admin.access"
  | "curriculum.manage"
  | "content.author"
  | "content.review"
  | "content.publish"
  | "questions.author"
  | "tutoring.review_flags"
  | "audit.view";

const ROLE_PERMISSIONS: Record<Role, readonly Permission[]> = {
  student: ["learn"],
  parent: [],
  educator: ["admin.access", "curriculum.manage", "content.author", "questions.author"],
  reviewer: ["admin.access", "content.review", "content.publish", "tutoring.review_flags"],
  admin: [
    "admin.access",
    "curriculum.manage",
    "content.author",
    "content.review",
    "content.publish",
    "questions.author",
    "tutoring.review_flags",
    "audit.view",
  ],
};

export type Actor = { id: string; role: Role };

export function can(actor: Actor | null | undefined, permission: Permission): boolean {
  return !!actor && ROLE_PERMISSIONS[actor.role].includes(permission);
}

export function assertCan(actor: Actor | null | undefined, permission: Permission): asserts actor is Actor {
  if (!actor) throw new AppError("UNAUTHENTICATED", "Please sign in.");
  if (!can(actor, permission)) throw forbidden();
}

export const STAFF_ROLES: readonly Role[] = ["educator", "reviewer", "admin"];
export const isStaff = (role: Role) => STAFF_ROLES.includes(role);
