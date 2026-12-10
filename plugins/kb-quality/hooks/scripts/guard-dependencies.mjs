// PreToolUse: no dependency is added without the team's sign-off (theme 3).
// Asks the developer before an edit to a dependency file or a package-adding command.
import { basename } from 'node:path';
import { readInput, loadConfig, decide, pass } from './lib.mjs';

const input = readInput();
const tool = input.tool_name;
const toolInput = input.tool_input || {};
const config = loadConfig(input.cwd);

const REASON =
  "A new or changed dependency needs the team's sign-off, agreed in a meeting or a PR. " +
  'First check whether pom.xml or package.json already declares a library that does the job. ' +
  'If not, run /dependency-request and wait for the approval before changing this file.';

if (['Edit', 'Write', 'MultiEdit'].includes(tool)) {
  if (config.dependencyFiles.includes(basename(toolInput.file_path || ''))) decide('ask', REASON);
  pass();
}

if (tool === 'Bash') {
  const command = String(toolInput.command || '');
  const addsPackage = [
    /\b(?:npm|pnpm)\s+(?:install|i|add)\b(?:\s+-{1,2}[\w-]+(?:=\S+)?)*\s+[^-\s;&|][^\s;&|]*/, // npm install [flags] <package>
    /\byarn\s+add\b/,
    /\bmvn\b[^;&|]*\bdependency:(?:get|copy)\b/,
    /\bnpx\s+(?:npm-check-updates|ncu)\b[^;&|]*\s-u\b/
  ];
  if (addsPackage.some(pattern => pattern.test(command))) decide('ask', REASON);
}

pass();
