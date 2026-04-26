import { readFileSync } from "node:fs";

const requiredDocs = [
  "AGENTS.md",
  "ARCHITECTURE.md",
  "docs/README.md",
  "docs/FRONTEND.md",
  "docs/DESIGN_SYSTEM.md",
  "docs/TESTING.md",
  "docs/QUALITY.md",
  "docs/SECURITY.md",
  "docs/EXECUTION_PLANS.md",
  "docs/harness/agent-workflow.md",
  "docs/harness/verification-loop.md",
  "docs/harness/review-loop.md",
  "docs/harness/prompt-patterns.md",
  "docs/exec-plans/templates/execution-plan-template.md",
];

const failures = [];

for (const file of requiredDocs) {
  let contents = "";

  try {
    contents = readFileSync(file, "utf8");
  } catch (error) {
    failures.push(`${file}: missing (${error.code ?? "read failed"})`);
    continue;
  }

  if (contents.trim().length === 0) {
    failures.push(`${file}: empty`);
  }
}

if (failures.length > 0) {
  console.error("Documentation validation failed:");
  for (const failure of failures) {
    console.error(`- ${failure}`);
  }
  process.exit(1);
}

console.log(`Documentation validation passed (${requiredDocs.length} files).`);
