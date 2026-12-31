// Runs when Claude finishes: if site files have uncommitted changes, they must
// pass `pnpm check`. A failure sends Claude back once to fix it.
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const cwd = resolve(import.meta.dirname, '../..');
if (JSON.parse(readFileSync(0, 'utf8')).stop_hook_active) process.exit(0);

const paths = ['src', 'public', 'astro.config.mjs', 'package.json', 'tsconfig.json'];
const changed = spawnSync('git', ['status', '--porcelain', '--', ...paths], {
  cwd,
  encoding: 'utf8',
});
if (changed.status === 0 && !changed.stdout.trim()) process.exit(0);

const check = spawnSync('pnpm', ['check'], { cwd, encoding: 'utf8' });
if (check.status !== 0) {
  const output = check.error?.message ?? check.stdout + check.stderr;
  console.error(`pnpm check failed. Fix this before finishing:\n${output.slice(-4000)}`);
  process.exit(2);
}
