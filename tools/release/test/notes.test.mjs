import assert from 'node:assert/strict';
import { test } from 'node:test';
import { notes } from '../notes.mjs';

const css = `# @jagel/ui-css

## 0.2.0

### Minor Changes

- abc123: Add Tag.

  With a second paragraph.

- def456: Fix the focus ring.

### Patch Changes

- @jagel/ui-tokens@0.2.0

## 0.1.0

### Minor Changes

- First release.
`;
const react = `# @jagel/ui-react

## 0.2.0

### Minor Changes

- abc123: Add Tag.

  With a second paragraph.

### Patch Changes

- Updated dependencies [abc123]
  - @jagel/ui-css@0.2.0
`;
const text = notes({ '@jagel/ui-css': css, '@jagel/ui-react': react }, '0.2.0');

test('lists a change of several packages once, with all of them', () => {
  assert.equal(text.split('Add Tag.').length, 2);
  assert.match(text, /With a second paragraph\.\n\n {2}`@jagel\/ui-css`, `@jagel\/ui-react`/);
  assert.match(text, /Fix the focus ring\.\n\n {2}`@jagel\/ui-css`\n/);
});

test('leaves out other versions and dependency updates', () => {
  assert.doesNotMatch(text, /First release|Updated dependencies|ui-tokens@|ui-css@/);
});

test('says so when nothing changed', () => {
  assert.match(notes({}, '0.3.0'), /^No changes besides the version\./);
});
