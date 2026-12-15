// Stylelint for @jagel/ui-css: component styles read tokens, not raw values.
import tokenValues from './stylelint/token-values.mjs';

export default {
  plugins: [tokenValues],
  rules: {
    'jgl/token-values': true,
    'color-named': 'never',
    'color-no-hex': true,
    'function-disallowed-list': ['rgb', 'rgba', 'hsl', 'hsla', 'oklch', 'oklab', 'lab', 'lch', 'hwb'],
    'declaration-no-important': true,
    'selector-class-pattern': ['^jgl-[a-z0-9-]+$', { message: (s) => `Class "${s}" must start with jgl-` }],
    'custom-property-pattern': [
      '^(jgl-|_jgl-)[a-z0-9-]+$',
      { message: (p) => `Custom property "--${p}" must be --jgl-* (token) or --_jgl-* (private)` },
    ],
  },
};
