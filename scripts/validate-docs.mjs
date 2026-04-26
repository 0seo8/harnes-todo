#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const warnings = [];
const errors = [];

const requiredFiles = [
  "AGENTS.md",
  "ARCHITECTURE.md",
  "docs/README.md",
  "docs/FRONTEND.md",
  "docs/DESIGN_SYSTEM.md",
  "docs/QUALITY.md",
  "docs/RELIABILITY.md",
  "docs/SECURITY.md",
  "docs/TESTING.md",
  "docs/EXECUTION_PLANS.md",
  "docs/DECISIONS.md",
  "docs/TECH_DEBT.md",
  "docs/harness/README.md",
  "docs/harness/agent-workflow.md",
  "docs/harness/verification-loop.md",
  "docs/harness/doc-gardening.md",
  "docs/exec-plans/README.md",
  "docs/exec-plans/templates/execution-plan-template.md",
];

const requiredDirs = [
  "docs/exec-plans/active",
  "docs/exec-plans/completed",
  "docs/exec-plans/templates",
  "docs/generated",
];

function absolute(relPath) {
  return path.join(root, relPath);
}

function exists(relPath) {
  return fs.existsSync(absolute(relPath));
}

function read(relPath) {
  return fs.readFileSync(absolute(relPath), "utf8");
}

function markdownFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if ([".git", ".next", "node_modules"].includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...markdownFiles(full));
    if (entry.isFile() && entry.name.endsWith(".md")) files.push(full);
  }
  return files;
}

function linkTarget(fromFile, href) {
  const clean = href.split("#")[0].split("?")[0];
  if (!clean || clean.startsWith("http://") || clean.startsWith("https://") || clean.startsWith("mailto:")) {
    return null;
  }
  if (clean.startsWith("/")) return path.join(root, clean.slice(1));
  return path.resolve(path.dirname(path.join(root, fromFile)), clean);
}

for (const dir of requiredDirs) {
  if (!exists(dir)) errors.push(`필수 디렉터리가 없습니다: ${dir}`);
}

for (const file of requiredFiles) {
  if (!exists(file)) {
    errors.push(`필수 문서가 없습니다: ${file}`);
    continue;
  }

  const body = read(file).trim();
  if (body.length === 0) errors.push(`빈 문서입니다: ${file}`);
  if (!/Last verified:\s*\d{4}-\d{2}-\d{2}/.test(body)) {
    warnings.push(`검증 날짜가 없습니다: ${file}`);
  }
  if (/TODO|TBD|Unknown|확인 필요/i.test(body)) {
    warnings.push(`확인 필요 표시가 있습니다: ${file}`);
  }
}

for (const file of markdownFiles(root)) {
  const relFile = path.relative(root, file).replaceAll(path.sep, "/");
  const body = fs.readFileSync(file, "utf8");
  for (const [, href] of body.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)) {
    const target = linkTarget(relFile, href);
    if (target && !fs.existsSync(target)) {
      errors.push(`${relFile}의 상대 링크가 깨졌습니다: ${href}`);
    }
  }
}

for (const warning of warnings) console.warn(`문서 경고: ${warning}`);

if (errors.length > 0) {
  for (const error of errors) console.error(`문서 오류: ${error}`);
  console.error("문서 검증에 실패했습니다. 위 오류를 수정하세요.");
  process.exit(1);
}

console.log(`문서 검증을 통과했습니다. 경고 ${warnings.length}개.`);
