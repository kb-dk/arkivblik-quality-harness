// PreToolUse: the team decides languages, not the agent (theme 4, decision 2).
// Asks before creating a file whose type is not on the repo's allow-list.
import { existsSync } from 'node:fs';
import { basename, extname, isAbsolute, join } from 'node:path';
import { readInput, loadConfig, decide, pass } from './lib.mjs';

const input = readInput();
if (input.tool_name !== 'Write') pass();

const filePath = String((input.tool_input || {}).file_path || '');
if (!filePath) pass();
const absolute = isAbsolute(filePath) ? filePath : join(input.cwd || process.cwd(), filePath);
if (existsSync(absolute)) pass(); // only new files

const name = basename(filePath);
const extension = (extname(name) || (name.startsWith('.') ? name : '')).toLowerCase();
if (!extension) pass(); // Dockerfile, Makefile and similar

const config = loadConfig(input.cwd);
const allowed = config.allowedExtensions.map(e => e.toLowerCase());
if (allowed.includes(extension)) pass();

decide(
  'ask',
  `New file type "${extension}" (${name}). This repo uses Java and Vue with TypeScript. ` +
    'Any other language is a team decision, decided case by case and recorded, for example as an ADR. ' +
    'Ask the developer before creating it; if it is approved, add the extension to .claude/kb-quality.json.'
);
