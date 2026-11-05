import "./load-env";
import { getDatabaseHandle } from "@/server/db";

const handle = getDatabaseHandle();
console.log(`Applying migrations (${handle.kind})…`);
await handle.migrate();
await handle.close();
console.log("Migrations applied.");
