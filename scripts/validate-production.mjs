#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, "..");
const npmCommand = process.platform === "win32" ? "npm.cmd" : "npm";

let hasFailures = false;

function printHeader(title) {
  console.log("\n============================================================");
  console.log(title);
  console.log("============================================================");
}

function fail(message) {
  hasFailures = true;
  console.error(`ERROR: ${message}`);
}

function warn(message) {
  console.warn(`WARN: ${message}`);
}

function ensurePathExists(relativePath, label) {
  const fullPath = path.join(repoRoot, relativePath);
  if (!fs.existsSync(fullPath)) {
    fail(`${label} missing at ${relativePath}`);
    return false;
  }
  return true;
}

function runNpmScript(prefix, scriptName) {
  const label = `${prefix}: npm run ${scriptName}`;
  printHeader(label);

  const result = spawnSync(npmCommand, ["--prefix", prefix, "run", scriptName], {
    cwd: repoRoot,
    stdio: "inherit",
    shell: true,
  });

  if (result.error) {
    fail(`${label} failed to start: ${result.error.message}`);
    return;
  }

  if (result.status !== 0) {
    fail(`${label} exited with code ${result.status}`);
  } else {
    console.log(`OK: ${label}`);
  }
}

function checkEnvFile(relativePath, requiredKeys) {
  printHeader(`env check: ${relativePath}`);
  const fullPath = path.join(repoRoot, relativePath);

  if (!fs.existsSync(fullPath)) {
    warn(`${relativePath} not found. If your platform injects env vars directly, this can be expected.`);
    return;
  }

  const content = fs.readFileSync(fullPath, "utf8");
  for (const key of requiredKeys) {
    const keyPattern = new RegExp(`^${key}=`, "m");
    if (!keyPattern.test(content)) {
      fail(`${relativePath} is missing required key ${key}`);
    }
  }

  console.log(`Checked keys in ${relativePath}`);
}

printHeader("Production validation");

ensurePathExists("frontend/package.json", "frontend package.json");
ensurePathExists("backend/package.json", "backend package.json");

checkEnvFile("backend/.env", [
  "DATABASE_URL",
  "JWT_SECRET",
  "JWT_REFRESH_SECRET",
  "JWT_EXPIRES_IN",
  "JWT_REFRESH_EXPIRES_IN",
  "PORT",
  "NODE_ENV",
  "CORS_ORIGIN",
]);

checkEnvFile("frontend/.env.local", ["NEXT_PUBLIC_API_URL"]);

runNpmScript("backend", "build");
runNpmScript("frontend", "lint");
runNpmScript("frontend", "build");

printHeader("Validation summary");

if (hasFailures) {
  console.error("Production validation finished with failures.");
  process.exit(1);
}

console.log("Production validation passed.");
process.exit(0);