// jgl/token-values: a raw px value that equals a token must use the token instead.
// Example: border-radius: 14px → var(--jgl-radius-lg). Values with no token (a 16px padding)
// are allowed. The token values come from @jagel/ui-tokens (default theme).
import stylelint from 'stylelint';
import { values, defaultTheme } from '@jagel/ui-tokens';

const ruleName = 'jgl/token-values';
const messages = stylelint.utils.ruleMessages(ruleName, {
  rejected: (prop, value, vars) => `${prop}: ${value} matches ${vars.join(' / ')}; use the token`,
});

// Which token groups apply to which properties.
const GROUPS = [
  [/^border(-[a-z-]+)?-radius$/, /^--jgl-radius-/],
  [/^(height|min-height|max-height|block-size|min-block-size)$/, /^--jgl-control-/],
  [/^font-size$/, /^--jgl-text-[a-z0-9]+-size$/],
  [/^(gap|row-gap|column-gap|padding|margin)(-[a-z-]+)?$/, /^--jgl-space-/],
];

const byValue = (varPattern) => {
  const map = new Map();
  for (const [name, value] of Object.entries(values[defaultTheme]))
    if (varPattern.test(name) && /^\d+(\.\d+)?px$/.test(value)) map.set(value, [...(map.get(value) ?? []), name]);
  return map;
};
const TABLES = GROUPS.map(([prop, vars]) => [prop, byValue(vars)]);

const rule = (enabled) => (root, result) => {
  if (!enabled) return;
  root.walkDecls((decl) => {
    const table = TABLES.find(([prop]) => prop.test(decl.prop))?.[1];
    if (!table) return;
    for (const px of decl.value.match(/(?<![\w.-])\d+(\.\d+)?px\b/g) ?? []) {
      const vars = table.get(px);
      if (vars)
        stylelint.utils.report({ ruleName, result, node: decl, message: messages.rejected(decl.prop, px, vars) });
    }
  });
};
rule.ruleName = ruleName;
rule.messages = messages;

export default stylelint.createPlugin(ruleName, rule);
