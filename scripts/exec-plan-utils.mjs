import fs from "node:fs";
import path from "node:path";

export const rootDir = process.cwd();
export const activeDir = path.join(rootDir, "docs", "exec-plans", "active");
export const completedDir = path.join(
  rootDir,
  "docs",
  "exec-plans",
  "completed"
);
export const templatePath = path.join(
  rootDir,
  "docs",
  "exec-plans",
  "templates",
  "execution-plan-template.md"
);

export function today() {
  return new Date().toISOString().slice(0, 10);
}

export function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9가-힣]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

export function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

export function listMarkdownFiles(dir) {
  if (!fs.existsSync(dir)) {
    return [];
  }

  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => path.join(dir, file));
}

export function readState(filePath) {
  const content = fs.readFileSync(filePath, "utf8");
  const match = content.match(/-\s*State:\s*([^\n\r]+)/i);

  return match?.[1]?.trim() ?? "";
}

export function isCompletedPlan(filePath) {
  return readState(filePath).toLowerCase() === "completed";
}

export function normalizePlanArg(value) {
  if (!value) {
    return "";
  }

  if (path.isAbsolute(value)) {
    return value;
  }

  if (value.includes(path.sep) || value.includes("/")) {
    return path.resolve(rootDir, value);
  }

  return path.join(activeDir, value);
}

export function movePlanToCompleted(filePath) {
  ensureDir(completedDir);

  const source = normalizePlanArg(filePath);

  if (!fs.existsSync(source)) {
    throw new Error(`EXEC_PLAN not found: ${filePath}`);
  }

  if (!isCompletedPlan(source)) {
    throw new Error(`EXEC_PLAN State must be Completed: ${filePath}`);
  }

  const target = path.join(completedDir, path.basename(source));

  if (fs.existsSync(target)) {
    throw new Error(`Completed EXEC_PLAN already exists: ${target}`);
  }

  fs.renameSync(source, target);
  return target;
}
