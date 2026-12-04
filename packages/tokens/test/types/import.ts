// Type-checked (not run) by `pnpm test`: the published entry point must work for TypeScript users.
import { cssVar, defaultTheme, themes, values, type Theme } from '@jagel/ui-tokens';

const first: Theme = themes[0]!;
const fallback: Theme = defaultTheme;
const space: 'var(--jgl-space-4)' = cssVar['space-4'];
const bg: string = values[first]['--jgl-bg'];

// @ts-expect-error: not a theme
const wrong: Theme = 'jagel-blue';

export { bg, fallback, space, wrong };
