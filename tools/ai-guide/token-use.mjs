// What each color variable is for. One source for the AI guide (generate.mjs) and the docs site (apps/docs).
const ROLE_USE = {
  primary: ['Main accent', 'the main accent'],
  secondary: ['Second accent', 'the second accent'],
  warning: ['Warning color', 'warnings'],
  error: ['Error color, also for destructive actions', 'errors'],
  focus: ['Focus color, only for focus indicators', 'focus'],
};
const COLOR_USE = {
  bg: 'Page background',
  surface: 'Cards, panels and fields on the page',
  'surface-2': 'Raised or hovered surfaces',
  'surface-3': 'The highest surface: pressed and selected states',
  border: 'Default borders and dividers',
  'border-strong': 'Stronger borders: hovered fields and controls',
  text: 'Body text',
  muted: 'Secondary text',
  subtle: 'Hints and meta text (still 4.5:1)',
  scrim: 'The overlay behind dialogs',
};
/** @param {string} name without the `--jgl-` prefix @returns {string | null} */
export function colorUse(name) {
  if (COLOR_USE[name]) return COLOR_USE[name];
  const m = /^(on-)?([a-z]+)(-soft|-text)?$/.exec(name);
  const role = m && ROLE_USE[m[2]];
  if (!role) return null;
  if (m[1]) return `Text and icons on a solid \`--jgl-${m[2]}\` fill`;
  if (m[3] === '-soft') return `Tinted background for ${role[1]} (soft variants, selected states)`;
  if (m[3] === '-text') return `Paragraph-size text in the color of ${role[1]} (4.5:1)`;
  return `${role[0]}: borders, icons, rings (3:1, not for paragraph text)`;
}
