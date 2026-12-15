// Tests for the jagel-ui-ai command (cli.mjs), run against a fake installed package in a temp folder.
// Run: node --test tools/ai-guide/test/   (pnpm ai:test)
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import {
  copyFileSync,
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { TARGETS } from '../cli.mjs';

const ROOT = fileURLToPath(new URL('../../../', import.meta.url));
let tmp, pkgAi, project;

before(() => {
  tmp = mkdtempSync(join(tmpdir(), 'jgl-ai-cli-'));
  // what a package ships: node_modules/@jagel/ui-css/dist/ai/{SKILL.md, references/, jagel-ui-ai.mjs}
  project = join(tmp, 'project');
  pkgAi = join(project, 'node_modules/@jagel/ui-css/dist/ai');
  cpSync(join(ROOT, 'ai/jagel-ui'), pkgAi, { recursive: true });
  copyFileSync(join(ROOT, 'tools/ai-guide/cli.mjs'), join(pkgAi, 'jagel-ui-ai.mjs'));
  // npx runs it through a symlink in node_modules/.bin
  mkdirSync(join(project, 'node_modules/.bin'), { recursive: true });
  symlinkSync(join(pkgAi, 'jagel-ui-ai.mjs'), join(project, 'node_modules/.bin/jagel-ui-ai'));
});
after(() => rmSync(tmp, { recursive: true, force: true }));

const run = (...args) =>
  spawnSync('node', [join(project, 'node_modules/.bin/jagel-ui-ai'), ...args], { cwd: project, encoding: 'utf8' });
const version = readFileSync(join(ROOT, 'ai/jagel-ui/SKILL.md'), 'utf8').match(/Jagel-UI v(\d+\.\d+\.\d+)/)[1];

test('--target claude copies the guide into .claude/skills/jagel-ui/ (through the .bin symlink)', () => {
  const r = run('--target', 'claude');
  assert.equal(r.status, 0, r.stderr);
  const dest = join(project, TARGETS.claude);
  assert.ok(existsSync(join(dest, 'SKILL.md')));
  for (const f of ['react.md', 'angular.md', 'patterns.md', 'tokens.md', 'themes.md']) {
    assert.ok(existsSync(join(dest, 'references', f)), f);
  }
  assert.match(r.stdout, new RegExp(`Jagel-UI v${version} AI guide copied to \\.claude/skills/jagel-ui/`));
  assert.match(r.stdout, /references\/patterns\.md/);
});

test('copilot and agents use their folders; any other value is a path', () => {
  assert.equal(run('--target=copilot').status, 0);
  assert.ok(existsSync(join(project, TARGETS.copilot, 'SKILL.md')));
  assert.equal(run('--target', 'agents').status, 0);
  assert.ok(existsSync(join(project, TARGETS.agents, 'SKILL.md')));
  assert.equal(run('--target', 'docs/ai/jagel').status, 0);
  assert.ok(existsSync(join(project, 'docs/ai/jagel/references/react.md')));
});

test('a newer guide is kept unless --force; the same version is replaced', () => {
  const dest = join(project, 'newer');
  mkdirSync(dest, { recursive: true });
  writeFileSync(join(dest, 'SKILL.md'), '<!-- Jagel-UI v99.0.0 -->\n');
  const r = run('--target', 'newer');
  assert.equal(r.status, 1);
  assert.match(r.stderr, /v99\.0\.0, newer than this one/);
  assert.equal(readFileSync(join(dest, 'SKILL.md'), 'utf8'), '<!-- Jagel-UI v99.0.0 -->\n');
  assert.equal(run('--target', 'newer', '--force').status, 0);
  assert.match(readFileSync(join(dest, 'SKILL.md'), 'utf8'), new RegExp(`Jagel-UI v${version}`));

  writeFileSync(join(dest, 'SKILL.md'), `<!-- Jagel-UI v${version} (edited) -->\n`);
  assert.equal(run('--target', 'newer').status, 0);
  assert.doesNotMatch(readFileSync(join(dest, 'SKILL.md'), 'utf8'), /\(edited\)/);
});

test('usage errors exit 2', () => {
  assert.equal(run().status, 2);
  assert.match(run().stderr, /--target is required/);
  assert.equal(run('--target', 'claude', '--nope').status, 2);
  assert.equal(run('--help').status, 0);
});
