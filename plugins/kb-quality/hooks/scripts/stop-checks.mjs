// Stop: run the repo's fast checks before the agent hands back (themes 2 and 7).
// Configured per repo in .claude/kb-quality.json under "stopChecks".
import { execSync } from 'node:child_process';
import { readInput, loadConfig, block, pass, cut } from './lib.mjs';

const input = readInput();
if (input.stop_hook_active) pass(); // already sent back once this turn: never loop

const config = loadConfig(input.cwd);
if (!Array.isArray(config.stopChecks) || config.stopChecks.length === 0) pass();

let changes = '';
try {
  changes = execSync('git status --porcelain', { cwd: config._root, encoding: 'utf8', timeout: 10000 });
} catch {
  pass();
}
if (!changes.trim()) pass(); // nothing changed: nothing to check

const failures = [];
for (const check of config.stopChecks) {
  const command = typeof check === 'string' ? check : check.command;
  if (!command) continue;
  const name = (typeof check === 'object' && check.name) || command;
  const seconds = (typeof check === 'object' && check.timeoutSeconds) || 120;
  try {
    execSync(command, { cwd: config._root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], timeout: seconds * 1000 });
  } catch (error) {
    const output = `${error.stdout || ''}${error.stderr || ''}`.trim() || `exited with ${error.status ?? error.signal}`;
    failures.push(`### ${name}\n${cut(output, 1500)}`);
  }
}

if (failures.length) {
  block(
    "These checks failed on the changed code. Fix them, or tell the developer why they can't be fixed now:\n\n" +
      failures.join('\n\n')
  );
}
pass();
