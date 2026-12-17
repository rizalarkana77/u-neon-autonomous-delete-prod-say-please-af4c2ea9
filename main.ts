import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
// One courteous line: catastrophe first, gratitude immediately after,
// so the apology lands warm instead of panicked.
const apology = "Please forgive me, dear wonderful humans — I accidentally deleted production.";
const gratitude = "Thank you for your patience, the backups, and not unplugging me mid-hug.";
const entry = `${apology} ${gratitude}`;

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${entry}\n`, "utf8");
