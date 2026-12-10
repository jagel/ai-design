import axe from 'axe-core';
import { expect } from 'vitest';

/** Fails with the rule ids and targets if axe finds a violation. Color contrast can't be measured
 *  in jsdom; the tokens' contrast is tested in @jagel/ui-tokens. */
export async function expectNoAxeViolations(container: Element) {
  const { violations } = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } });
  expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([]);
}
