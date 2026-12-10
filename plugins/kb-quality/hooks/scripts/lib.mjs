// Shared helpers for the kb-quality hooks. Plain Node 18 or later, no packages.
// Each repo can tune the hooks in .claude/kb-quality.json (see repo-templates/).
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';

export const DEFAULTS = {
  // New files with other extensions need a recorded team decision (decision 2).
  allowedExtensions: [
    '.java', '.xml', '.properties', '.yml', '.yaml', '.json', '.md', '.sql',
    '.vue', '.ts', '.tsx', '.js', '.mjs', '.cjs', '.css', '.scss', '.html',
    '.bru', '.txt', '.sh', '.svg', '.png', '.ico', '.gitignore', '.editorconfig'
  ],
  // Editing these asks for the team's sign-off (theme 3).
  dependencyFiles: [
    'pom.xml', 'package.json', 'package-lock.json', 'yarn.lock', 'pnpm-lock.yaml',
    'build.gradle', 'build.gradle.kts'
  ],
  // Path fragments the secret scan skips, e.g. "src/test/resources/fake-keys/".
  secretScanIgnore: [],
  // "auto" runs the repo's own ESLint on edited frontend files; null turns it off;
  // any other string is a shell command where {file} is the edited file.
  lint: { frontend: 'auto', backend: null },
  // Fast checks run when the agent finishes a turn with changed files.
  stopChecks: []
};

export function readInput() {
  try {
    return JSON.parse(readFileSync(0, 'utf8') || '{}');
  } catch {
    return {};
  }
}

// Walks up from startDir to the nearest .claude/kb-quality.json.
export function loadConfig(startDir) {
  const start = resolve(startDir || process.cwd());
  let dir = start;
  for (;;) {
    const file = join(dir, '.claude', 'kb-quality.json');
    if (existsSync(file)) {
      try {
        const own = JSON.parse(readFileSync(file, 'utf8'));
        return { ...DEFAULTS, ...own, lint: { ...DEFAULTS.lint, ...(own.lint || {}) }, _root: dir };
      } catch {
        return { ...DEFAULTS, _root: dir, _configError: file };
      }
    }
    const up = dirname(dir);
    if (up === dir) return { ...DEFAULTS, _root: start };
    dir = up;
  }
}

// PreToolUse answer: "allow", "deny" or "ask".
export function decide(decision, reason) {
  process.stdout.write(JSON.stringify({
    hookSpecificOutput: {
      hookEventName: 'PreToolUse',
      permissionDecision: decision,
      permissionDecisionReason: reason
    }
  }));
  process.exit(0);
}

// PostToolUse and Stop: hand the reason back to Claude so it acts on it.
export function block(reason) {
  process.stdout.write(JSON.stringify({ decision: 'block', reason }));
  process.exit(0);
}

export function pass() {
  process.exit(0);
}

// The text an Edit, MultiEdit or Write would put into the file.
export function newContent(toolInput = {}) {
  if (typeof toolInput.content === 'string') return toolInput.content;
  if (typeof toolInput.new_string === 'string') return toolInput.new_string;
  if (Array.isArray(toolInput.edits)) return toolInput.edits.map(e => e.new_string || '').join('\n');
  return '';
}

export function cut(text, max = 3000) {
  const s = String(text || '');
  return s.length > max ? `${s.slice(0, max)}\n... (output cut)` : s;
}
