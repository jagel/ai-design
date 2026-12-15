// Tests for check-examples.mjs: correct examples pass, and each rule catches its mistake.
// Run: node --test tools/ai-guide/test/   (pnpm ai:test)
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';

const script = fileURLToPath(new URL('../check-examples.mjs', import.meta.url));
const fixture = fileURLToPath(new URL('fixtures/examples.md', import.meta.url));
const run = (...files) => spawnSync('node', [script, ...files], { encoding: 'utf8' });

test('the guide examples pass', () => {
  const r = run();
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /AI guide examples OK/);
});

test('each rule catches its mistake, and the correct blocks pass', () => {
  const r = run(fixture);
  assert.equal(r.status, 1);
  const out = r.stderr;
  const expected = [
    /:\d+: raw hex color/,
    /:\d+: px value/,
    /:\d+: raw color function/,
    /:\d+: custom property without the jgl- prefix/,
    /:\d+: MDI icon/,
    /class \.jgl-nope doesn't exist/,
    /phNotAnIcon isn't a Phosphor icon/,
    /unknown theme "jagel-blue"/,
    /\[\(error\)\] on <jgl-text-line>: error isn't two-way/,
    /<jgl-text-line> needs label/,
    /variant="filled" on <button>/,
    /<button> has no input "tone"/,
    /<button> needs label/,
    /imports must include JglIcon/,
    /imports must include JglIconButton/,
    /TS2322: .*Property 'kind' does not exist/,
    /<TrashIcon \/> used directly/,
    /TS2305: .*no exported member 'phNotAnIcon'/,
  ];
  for (const re of expected) assert.match(out, re);
  // nothing reported in the two correct blocks (fixture lines 6–40)
  for (const m of out.matchAll(/examples\.md:(\d+):/g)) assert.ok(Number(m[1]) > 40, `false positive on line ${m[1]}`);
});
