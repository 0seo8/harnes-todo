import { execFileSync } from "node:child_process";

import { activeDir, listMarkdownFiles } from "./exec-plan-utils.mjs";

const codeChangePatterns = [
  /^app\//,
  /^components\//,
  /^lib\//,
  /^scripts\//,
  /^\.husky\//,
  /^package\.json$/,
  /^pnpm-lock\.yaml$/,
  /^next\.config\./,
  /^eslint\.config\./,
  /^tsconfig\.json$/,
  /^vitest\.config\./,
  /^playwright\.config\./,
  /^postcss\.config\./,
  /^components\.json$/,
];

function getStagedFiles() {
  const output = execFileSync("git", ["diff", "--cached", "--name-only"], {
    encoding: "utf8",
  });

  return output
    .split(/\r?\n/)
    .map((file) => file.trim())
    .filter(Boolean)
    .map((file) => file.replaceAll("\\", "/"));
}

const stagedFiles = getStagedFiles();
const hasCodeChanges = stagedFiles.some((file) =>
  codeChangePatterns.some((pattern) => pattern.test(file))
);

if (!hasCodeChanges) {
  console.log("No staged code changes. EXEC_PLAN check skipped.");
  process.exit(0);
}

const activePlans = listMarkdownFiles(activeDir);

if (activePlans.length === 0) {
  console.error(
    'Code changes require an active EXEC_PLAN. Run: pnpm exec-plan:create "<title>"'
  );
  process.exit(1);
}

console.log(`EXEC_PLAN check passed: ${activePlans.length} active plan(s).`);
