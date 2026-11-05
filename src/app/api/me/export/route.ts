import { getCurrentUser } from "@/server/auth/current-user";
import { exportUserData } from "@/server/governance/data-rights";

export const dynamic = "force-dynamic";

/** Download everything we hold about the signed-in user (DPDP right to access). */
export async function GET() {
  const user = await getCurrentUser();
  if (!user) return new Response("Unauthorized", { status: 401 });
  const data = await exportUserData(user.id);
  return new Response(JSON.stringify(data, null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": `attachment; filename="my-data-${new Date().toISOString().slice(0, 10)}.json"`,
      "Cache-Control": "no-store",
    },
  });
}
