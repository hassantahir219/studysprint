// Runs vitest with an upper-case drive letter in its paths.
// On Windows, starting from "d:\..." makes vitest load itself from both
// "d:/" and "D:/" ("Cannot read properties of undefined (reading 'config')").
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";

const upperDrive = (p) => p.replace(/^[a-z]:/, (drive) => drive.toUpperCase());

const require = createRequire(import.meta.url);
const pkg = require.resolve("vitest/package.json");
const bin = upperDrive(join(dirname(pkg), "vitest.mjs"));
const cwd = upperDrive(process.cwd());

const result = spawnSync(process.execPath, [bin, ...process.argv.slice(2)], {
  cwd,
  stdio: "inherit",
});
process.exit(result.status ?? 1);
