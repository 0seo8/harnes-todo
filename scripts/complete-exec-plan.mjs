import path from "node:path";

import { movePlanToCompleted, rootDir } from "./exec-plan-utils.mjs";

const plan = process.argv[2];

if (!plan) {
  console.error("Usage: pnpm exec-plan:complete <file>");
  process.exit(1);
}

try {
  const target = movePlanToCompleted(plan);
  console.log(`Moved EXEC_PLAN to ${path.relative(rootDir, target)}`);
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
}
