#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const errors = [];
const warnings = [];
const sourceExtensions = new Set([".ts", ".tsx", ".js", ".jsx", ".mts", ".mjs"]);
const ignoredDirs = new Set([".git", ".next", "node_modules", "playwright-report", "test-results", "docs"]);

function walk(dir) {
  const result = [];
  if (!fs.existsSync(dir)) return result;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ignoredDirs.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) result.push(...walk(full));
    if (entry.isFile() && sourceExtensions.has(path.extname(entry.name))) result.push(full);
  }
  return result;
}

function rel(file) {
  return path.relative(root, file).replaceAll(path.sep, "/");
}

function importsFor(body) {
  const imports = [];
  const patterns = [
    /import\s+(?:type\s+)?(?:[^'"]+?\s+from\s+)?["']([^"']+)["']/g,
    /export\s+(?:type\s+)?[^'"]+?\s+from\s+["']([^"']+)["']/g,
    /import\(\s*["']([^"']+)["']\s*\)/g,
  ];
  for (const pattern of patterns) {
    for (const match of body.matchAll(pattern)) imports.push(match[1]);
  }
  return imports;
}

function normalizeProjectImport(specifier, fromFile) {
  if (specifier.startsWith("@/")) return specifier.slice(2);
  if (specifier.startsWith(".")) {
    return path.relative(root, path.resolve(path.dirname(fromFile), specifier)).replaceAll(path.sep, "/");
  }
  return null;
}

for (const file of walk(root)) {
  const relativeFile = rel(file);
  const body = fs.readFileSync(file, "utf8");
  const isClient = /^\s*["']use client["']/.test(body);

  for (const specifier of importsFor(body)) {
    const projectImport = normalizeProjectImport(specifier, file);

    if (relativeFile.startsWith("lib/") && projectImport?.startsWith("app/")) {
      errors.push(`${relativeFile}에서 ${specifier}를 import합니다. 공유 lib가 app 라우트에 의존하면 재사용과 테스트가 불안정해집니다.`);
    }

    if (relativeFile.startsWith("lib/") && projectImport?.startsWith("components/")) {
      errors.push(`${relativeFile}에서 ${specifier}를 import합니다. 공유 lib는 UI에 독립적이어야 하므로 UI 동작은 components로 옮기거나 의존 방향을 바꾸세요.`);
    }

    if (relativeFile.startsWith("components/ui/") && projectImport?.startsWith("app/")) {
      errors.push(`${relativeFile}에서 ${specifier}를 import합니다. 재사용 UI 컴포넌트는 라우트 수준 app 코드에 의존하면 안 됩니다.`);
    }

    if (isClient && ["fs", "node:fs", "path", "node:path", "crypto", "node:crypto"].includes(specifier)) {
      errors.push(`${relativeFile}은 Client Component인데 ${specifier}를 import합니다. 브라우저 번들에는 Node 전용 모듈이 들어가면 안 됩니다.`);
    }

    if (isClient && projectImport && /(^|\/)(server|actions|db|auth)\b/.test(projectImport)) {
      warnings.push(`${relativeFile}에서 ${specifier}를 import합니다. 서버/클라이언트 경계를 넘지 않는지 확인하세요.`);
    }
  }

  if (relativeFile.startsWith("components/ui/") && /process\.env\.(?!NEXT_PUBLIC_)/.test(body)) {
    errors.push(`${relativeFile}에서 비공개 env var를 읽습니다. 디자인 시스템 컴포넌트는 클라이언트에서 실행될 수 있으므로 비밀 값을 노출하면 안 됩니다.`);
  }
}

for (const warning of warnings) console.warn(`아키텍처 경고: ${warning}`);

if (errors.length > 0) {
  for (const error of errors) console.error(`아키텍처 오류: ${error}`);
  console.error("아키텍처 검증에 실패했습니다. 각 오류의 경계 위반 이유를 읽고 import 방향을 고치거나 새 규칙을 문서화하세요.");
  process.exit(1);
}

console.log(`아키텍처 검증을 통과했습니다. 경고 ${warnings.length}개.`);
