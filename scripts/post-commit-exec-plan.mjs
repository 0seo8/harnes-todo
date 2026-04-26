import path from "node:path";

import {
  activeDir,
  isCompletedPlan,
  listMarkdownFiles,
  movePlanToCompleted,
  rootDir,
} from "./exec-plan-utils.mjs";

const completedPlans = listMarkdownFiles(activeDir).filter(isCompletedPlan);

if (completedPlans.length === 0) {
  console.log("No completed EXEC_PLAN files to move.");
  process.exit(0);
}

for (const plan of completedPlans) {
  const target = movePlanToCompleted(plan);
  console.log(
    `Moved ${path.relative(rootDir, plan)} -> ${path.relative(rootDir, target)}`
  );
}
