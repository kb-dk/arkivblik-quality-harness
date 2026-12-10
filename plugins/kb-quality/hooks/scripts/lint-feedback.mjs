// PostToolUse: run the repo's linter on the edited file and hand errors back
// to the agent, so standards are fixed while it works (themes 2 and 7).
import { execFileSync, execSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { dirname, extname, isAbsolute, join, resolve } from 'node:path';
import { readInput, loadConfig, block, pass, cut } from './lib.mjs';

const input = readInput();
const filePath = String((input.tool_input || {}).file_path || '');
if (!filePath) pass();
const absolute = isAbsolute(filePath) ? filePath : resolve(input.cwd || process.cwd(), filePath);
if (!existsSync(absolute)) pass();

const config = loadConfig(dirname(absolute));
const extension = extname(absolute).toLowerCase();
const frontend = ['.vue', '.ts', '.tsx', '.js', '.mjs', '.cjs'].includes(extension);
const backend = extension === '.java';

function findLocalEslint(from) {
  let dir = from;
  for (;;) {
    const bin = join(dir, 'node_modules', '.bin', process.platform === 'win32' ? 'eslint.cmd' : 'eslint');
    if (existsSync(bin)) return { bin, dir };
    const up = dirname(dir);
    if (up === dir) return null;
    dir = up;
  }
}

function runShell(template) {
  const command = template.replaceAll('{file}', JSON.stringify(absolute));
  execSync(command, { cwd: config._root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], timeout: 80000 });
}

try {
  if (frontend && config.lint.frontend === 'auto') {
    const eslint = findLocalEslint(dirname(absolute));
    if (!eslint) pass();
    execFileSync(eslint.bin, [absolute], { cwd: eslint.dir, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], timeout: 80000 });
  } else if (frontend && typeof config.lint.frontend === 'string') {
    runShell(config.lint.frontend);
  } else if (backend && typeof config.lint.backend === 'string') {
    runShell(config.lint.backend);
  }
} catch (error) {
  if (error.code === 'ENOENT' || error.signal === 'SIGTERM') pass(); // linter missing or too slow: stay quiet
  const output = `${error.stdout || ''}${error.stderr || ''}`.trim();
  if (output) block(`The linter reports problems in ${filePath}. Fix them before you go on:\n\n${cut(output, 2500)}`);
}

pass();
