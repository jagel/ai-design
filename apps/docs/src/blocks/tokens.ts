import { defaultTheme, themes, values, type Theme } from '@jagel/ui-tokens';

export { themes };

/** Token names without the `--jgl-` prefix, in token order. */
export const tokenNames = Object.keys(values[defaultTheme]).map((n) => n.slice('--jgl-'.length));

export function tokenValue(name: string, theme: Theme): string {
  const value = (values[theme] as Record<string, string>)[`--jgl-${name}`];
  if (value === undefined) throw new Error(`--jgl-${name} is not a token`);
  return value;
}
