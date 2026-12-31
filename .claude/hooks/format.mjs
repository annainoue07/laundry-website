// Runs after Claude edits a file: formats that file with Prettier.
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { isAbsolute, relative, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '../..');
const file = JSON.parse(readFileSync(0, 'utf8')).tool_input?.file_path;
const path = file && relative(root, resolve(root, file));

if (path && !path.startsWith('..') && !isAbsolute(path)) {
  const result = spawnSync(
    'node_modules/.bin/prettier',
    ['--write', '--ignore-unknown', '--log-level', 'warn', path],
    { cwd: root, encoding: 'utf8' },
  );
  if (result.status !== 0) {
    console.error(result.error?.message ?? result.stderr);
    process.exit(2); // Shows the problem to Claude.
  }
}
