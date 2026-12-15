import { colorUse } from '../../../../tools/ai-guide/token-use.mjs';
import { themes, tokenNames, tokenValue } from './tokens';

const ACCENTS = ['primary', 'secondary', 'warning', 'error', 'focus'] as const;
const isColor = (name: string) => colorUse(name) !== null;
const accentOf = (name: string) => ACCENTS.find((role) => name.replace(/^on-/, '').split('-')[0] === role);

export interface ColorTableProps {
  /** `neutral` for the surfaces, borders and text; or the role whose ramp to show. */
  group: 'neutral' | (typeof ACCENTS)[number];
}

/** Every color variable of a group: what it's for and its value in each theme, read from the tokens. */
export function ColorTable({ group }: ColorTableProps) {
  const names = tokenNames.filter((n) => isColor(n) && (accentOf(n) ?? 'neutral') === group);
  return (
    <div className="docs-table sb-unstyled">
      <table>
        <thead>
          <tr>
            <th scope="col">Variable</th>
            <th scope="col">Use for</th>
            {themes.map((theme) => (
              <th scope="col" key={theme}>
                {theme}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {names.map((name) => (
            <tr key={name}>
              <th scope="row">
                <code className="jgl-code">--jgl-{name}</code>
              </th>
              <td>{colorUse(name)?.replaceAll('`', '')}</td>
              {themes.map((theme) => (
                <td key={theme}>
                  <span className="docs-swatch" style={{ background: tokenValue(name, theme) }} />
                  <code className="jgl-code">{tokenValue(name, theme)}</code>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
