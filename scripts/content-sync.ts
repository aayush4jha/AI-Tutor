/**
 * Adds newly authored chapters to the configured database without resetting it.
 *   npm run content:sync        (stop `npm run dev` first: the embedded database is single-process)
 */
import "./load-env";
import { authoredChapters } from "../content/index";
import { getDatabaseHandle } from "../src/server/db";
import { syncAuthoredChapters } from "../src/server/db/seed/sync";

const handle = getDatabaseHandle();
const added = await syncAuthoredChapters(handle.db, authoredChapters, (line) => console.log(line));
console.log(added.length ? `\nAdded ${added.length} chapter(s).` : "Every authored chapter is already in the database.");
await handle.close();
