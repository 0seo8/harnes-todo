import fs from "node:fs";
import path from "node:path";

import { activeDir, ensureDir, slugify, templatePath, today } from "./exec-plan-utils.mjs";

const title = process.argv.slice(2).join(" ").trim();

if (!title) {
  console.error('Usage: pnpm exec-plan:create "<title>"');
  process.exit(1);
}

ensureDir(activeDir);

const date = today();
const slug = slugify(title) || "exec-plan";
const filePath = path.join(activeDir, `${date}-${slug}.md`);

if (fs.existsSync(filePath)) {
  console.error(`EXEC_PLAN already exists: ${filePath}`);
  process.exit(1);
}

const template = fs.existsSync(templatePath)
  ? fs.readFileSync(templatePath, "utf8")
  : "# Execution Plan: <Title>\n\n## Status\n\n- State: Draft\n";

const content = template
  .replace("# Execution Plan: <Title>", `# Execution Plan: ${title}`)
  .replace("Last verified: 2026-04-26", `Last verified: ${date}`)
  .replace("- State: Draft | Active | Blocked | Completed | Superseded", "- State: Active")
  .replace("- Created:", `- Created: ${date}`)
  .replace("- Last updated:", `- Last updated: ${date}`);

fs.writeFileSync(filePath, content, "utf8");

console.log(path.relative(process.cwd(), filePath));
