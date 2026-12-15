import type { CSSProperties } from 'react';
import { themes, tokenNames, tokenValue } from './tokens';

/** How to draw a token: a bar as wide or a box as high as it, or a box with its corners or its shadow. */
export type TokenSample = 'width' | 'height' | 'radius' | 'shadow';

const SAMPLE: Record<TokenSample, (cssVar: string) => CSSProperties> = {
  width: (v) => ({ width: v }),
  height: (v) => ({ height: v }),
  radius: (v) => ({ borderRadius: v }),
  shadow: (v) => ({ boxShadow: v }),
};

export interface TokenTableProps {
  /** Start of the token names: `space`, `radius`, `control`, `shadow`, `duration`. */
  prefix: string;
  /** Draws each token in the current theme. Leave it out for tokens with nothing to draw. */
  sample?: TokenSample;
}

/** Every token of a scale with its value, read from the tokens. One value column per theme if they differ. */
export function TokenTable({ prefix, sample }: TokenTableProps) {
  const names = tokenNames.filter((n) => n.startsWith(`${prefix}-`));
  if (!names.length) throw new Error(`no tokens start with --jgl-${prefix}-`);
  const perTheme = names.some((n) => new Set(themes.map((t) => tokenValue(n, t))).size > 1);
  const columns = perTheme ? themes : themes.slice(0, 1);
  return (
    <div className="docs-table sb-unstyled">
      <table>
        <thead>
          <tr>
            <th scope="col">Variable</th>
            {columns.map((theme) => (
              <th scope="col" key={theme}>
                {perTheme ? theme : 'Value'}
              </th>
            ))}
            {sample && <th scope="col">Sample</th>}
          </tr>
        </thead>
        <tbody>
          {names.map((name) => (
            <tr key={name}>
              <th scope="row">
                <code className="jgl-code">--jgl-{name}</code>
              </th>
              {columns.map((theme) => (
                <td key={theme}>
                  <code className="jgl-code">{tokenValue(name, theme)}</code>
                </td>
              ))}
              {sample && (
                <td>
                  <span className="docs-sample" data-sample={sample} style={SAMPLE[sample](`var(--jgl-${name})`)} />
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
