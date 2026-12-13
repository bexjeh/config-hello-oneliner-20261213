import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const greetingOutDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const darkLaunchExcuse =
  "I needed 400 lines so 'Hello, World!' could launch dark: flag off by default, kill switch armed, rollback rehearsed — because if the world actually replies, that's an incident, and I refuse to be on call for it.";
mkdirSync(greetingOutDir, { recursive: true });
writeFileSync(join(greetingOutDir, "entry.txt"), darkLaunchExcuse + "\n", "utf8");
