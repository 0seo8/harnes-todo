#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const generatedDir = path.join(root, "docs", "generated");
fs.mkdirSync(generatedDir, { recursive: true });

function listFiles(dir, predicate) {
  const result = [];
  if (!fs.existsSync(dir)) return result;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if ([".git", ".next", "node_modules", "playwright-report", "test-results"].includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) result.push(...listFiles(full, predicate));
    if (entry.isFile() && predicate(full)) result.push(full);
  }
  return result;
}

function rel(file) {
  return path.relative(root, file).replaceAll(path.sep, "/");
}

function mdLink(file) {
  const relative = rel(file);
  return `- [${relative}](../../${relative})`;
}

const packageJson = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
const scripts = Object.entries(packageJson.scripts ?? {})
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([name, command]) => `| \`${name}\` | \`${command}\` |`)
  .join("\n");

const routes = listFiles(path.join(root, "app"), (file) => /(?:page|layout|loading|error|not-found|route)\.(tsx|ts|jsx|js)$/.test(file))
  .sort()
  .map(mdLink)
  .join("\n") || "- App Router 라우트 파일을 찾지 못했습니다.";

const components = listFiles(path.join(root, "components"), (file) => /\.(tsx|ts)$/.test(file))
  .sort()
  .map(mdLink)
  .join("\n") || "- 컴포넌트 파일을 찾지 못했습니다.";

const envRefs = listFiles(root, (file) => /\.(ts|tsx|js|jsx|mts|mjs)$/.test(file))
  .flatMap((file) => {
    const body = fs.readFileSync(file, "utf8");
    const names = [...body.matchAll(/process\.env\.([A-Z0-9_]+)/g)].map((match) => match[1]);
    return [...new Set(names)].map((name) => `| \`${name}\` | [${rel(file)}](../../${rel(file)}) |`);
  })
  .sort()
  .join("\n") || "| 없음 | 참조 없음 |";

fs.writeFileSync(
  path.join(generatedDir, "script-index.md"),
  `# 스크립트 색인\n\nLast verified: ${new Date().toISOString().slice(0, 10)}\n\n\`pnpm docs:generate\`로 생성한 문서입니다.\n\n| 스크립트 | 명령 |\n|---|---|\n${scripts}\n`,
);

fs.writeFileSync(
  path.join(generatedDir, "route-map.md"),
  `# 라우트 맵\n\nLast verified: ${new Date().toISOString().slice(0, 10)}\n\n\`pnpm docs:generate\`로 생성한 문서입니다.\n\n${routes}\n`,
);

fs.writeFileSync(
  path.join(generatedDir, "component-index.md"),
  `# 컴포넌트 색인\n\nLast verified: ${new Date().toISOString().slice(0, 10)}\n\n\`pnpm docs:generate\`로 생성한 문서입니다.\n\n${components}\n`,
);

fs.writeFileSync(
  path.join(generatedDir, "environment-index.md"),
  `# 환경 변수 색인\n\nLast verified: ${new Date().toISOString().slice(0, 10)}\n\n\`pnpm docs:generate\`로 생성한 문서입니다.\n\n| 변수 | 참조 위치 |\n|---|---|\n${envRefs}\n`,
);

console.log("docs/generated에 생성 문서를 작성했습니다.");
