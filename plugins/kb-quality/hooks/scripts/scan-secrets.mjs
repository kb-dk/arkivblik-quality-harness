// PreToolUse: hard-coded secrets in code are a "big no" (theme 7).
// Denies an edit that would write a likely secret. CI runs gitleaks as the full scan.
import { readInput, loadConfig, decide, newContent, pass } from './lib.mjs';

const input = readInput();
if (!['Edit', 'Write', 'MultiEdit'].includes(input.tool_name)) pass();

const toolInput = input.tool_input || {};
const filePath = String(toolInput.file_path || '');
const config = loadConfig(input.cwd);
if (config.secretScanIgnore.some(fragment => fragment && filePath.includes(fragment))) pass();

const text = newContent(toolInput);
if (!text) pass();

const PLACEHOLDER = /^(?:changeme|change_me|password|passw0rd|secret|example|dummy|placeholder|your[-_ ].*|x{4,}|\*{4,}|<.*>|\[.*\]|test.*)$/i;

const PATTERNS = [
  ['a private key', /-----BEGIN (?:RSA |EC |DSA |OPENSSH |PGP |ENCRYPTED )?PRIVATE KEY-----/],
  ['an AWS access key', /\bAKIA[0-9A-Z]{16}\b/],
  ['a GitHub token', /\bgh[pousr]_[A-Za-z0-9]{36,}\b/],
  ['a Slack token', /\bxox[abprs]-[A-Za-z0-9-]{10,}\b/],
  ['a JSON Web Token', /\beyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}/],
  ['a password or key assigned in code',
    /(?:password|passwd|pwd|secret|api[_-]?key|access[_-]?token|client[_-]?secret|auth[_-]?token)["']?\s*[:=]\s*["']([^"'\s$%{}]{8,})["']/i]
];

for (const [label, pattern] of PATTERNS) {
  const match = text.match(pattern);
  if (!match) continue;
  if (match[1] && PLACEHOLDER.test(match[1])) continue;
  decide(
    'deny',
    `This edit to ${filePath || 'the file'} appears to contain ${label}. Hard-coded secrets must not enter the code. ` +
      'Read the value from configuration or the environment instead. ' +
      'If this is a false positive, tell the developer; they can add the path to secretScanIgnore in .claude/kb-quality.json.'
  );
}

pass();
