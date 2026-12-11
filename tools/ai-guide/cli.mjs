#!/usr/bin/env node
// jagel-ui-ai: copies the Jagel-UI AI guide into a project, where an AI assistant reads it.
// Shipped in @jagel/ui-react, @jagel/ui-angular and @jagel/ui-css as ai/jagel-ui-ai.mjs, next to the guide.
// No dependencies: it only uses Node's standard library.
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, realpathSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

/** Where each assistant reads skills or instructions. Change a folder here when a tool moves it. */
export const TARGETS = {
  claude: '.claude/skills/jagel-ui',
  copilot: '.github/skills/jagel-ui',
  agents: '.agents/jagel-ui',
};

const USAGE = `Copy the Jagel-UI AI guide into this project.

Usage: npx jagel-ui-ai --target <${Object.keys(TARGETS).join('|')}|path> [--force]

  --target   ${Object.entries(TARGETS)
    .map(([k, v]) => `${k} → ${v}/`)
    .join(', ')}
             Any other value is a folder, relative to the current directory.
  --force    Overwrite a guide from a newer Jagel-UI version.
  --help     Show this help.`;

const VERSION_RE = /Jagel-UI v(\d+)\.(\d+)\.(\d+)/;

/** The guide's version from its SKILL.md: [major, minor, patch], or null. */
export function guideVersion(skillFile) {
  if (!existsSync(skillFile)) return null;
  const m = VERSION_RE.exec(readFileSync(skillFile, 'utf8'));
  return m ? m.slice(1).map(Number) : null;
}

const compare = (a, b) => a.map((n, i) => n - b[i]).find((d) => d !== 0) ?? 0;

/** Copy the guide in `source` into `dest`. Returns the copied files. Throws when dest has a newer guide. */
export function install(source, dest, { force = false } = {}) {
  const ours = guideVersion(join(source, 'SKILL.md'));
  if (!ours) throw new Error(`no guide found next to the command (${source})`);
  const theirs = guideVersion(join(dest, 'SKILL.md'));
  if (theirs && compare(theirs, ours) > 0 && !force) {
    throw new Error(
      `${dest} has the guide of Jagel-UI v${theirs.join('.')}, newer than this one (v${ours.join('.')}). Use --force to replace it.`,
    );
  }
  const files = [
    'SKILL.md',
    ...readdirSync(join(source, 'references'))
      .filter((f) => f.endsWith('.md'))
      .map((f) => `references/${f}`),
  ];
  mkdirSync(join(dest, 'references'), { recursive: true });
  for (const f of files) copyFileSync(join(source, f), join(dest, f));
  return { version: ours.join('.'), files: files.map((f) => join(dest, f)) };
}

export function parseArgs(argv) {
  const opts = { target: null, force: false, help: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--help' || a === '-h') opts.help = true;
    else if (a === '--force') opts.force = true;
    else if (a === '--target') opts.target = argv[++i] ?? null;
    else if (a.startsWith('--target=')) opts.target = a.slice('--target='.length);
    else throw new Error(`unknown option: ${a}`);
  }
  return opts;
}

function main() {
  let opts;
  try {
    opts = parseArgs(process.argv.slice(2));
  } catch (e) {
    console.error(`jagel-ui-ai: ${e.message}\n\n${USAGE}`);
    return 2;
  }
  if (opts.help) {
    console.log(USAGE);
    return 0;
  }
  if (!opts.target) {
    console.error(`jagel-ui-ai: --target is required\n\n${USAGE}`);
    return 2;
  }
  const dest = resolve(process.cwd(), TARGETS[opts.target] ?? opts.target);
  try {
    const { version, files } = install(dirname(fileURLToPath(import.meta.url)), dest, opts);
    console.log(`Jagel-UI v${version} AI guide copied to ${relative(process.cwd(), dest) || '.'}/:`);
    for (const f of files) console.log(`  ${relative(process.cwd(), f)}`);
    return 0;
  } catch (e) {
    console.error(`jagel-ui-ai: ${e.message}`);
    return 1;
  }
}

// Run when called as a command. npx calls it through a symlink in node_modules/.bin, hence realpath.
const isMain = () => {
  try {
    return realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url));
  } catch {
    return false;
  }
};
if (process.argv[1] && isMain()) process.exitCode = main();
