import { defaultTheme } from '@jagel/ui-tokens';
import { tokenNames, tokenValue } from './tokens';

const styles = [...new Set(tokenNames.flatMap((n) => /^text-([a-z0-9]+)-/.exec(n)?.[1] ?? []))];
// The type scale is the same in every theme.
const value = (style: string, part: string) => tokenValue(`text-${style}-${part}`, defaultTheme);

/** Every text style: its class, an example, and its size, line height and weight, read from the tokens. */
export function TypeTable() {
  return (
    <div className="docs-table sb-unstyled">
      <table>
        <thead>
          <tr>
            <th scope="col">Class</th>
            <th scope="col">Example</th>
            <th scope="col">Size / line height</th>
            <th scope="col">Weight</th>
          </tr>
        </thead>
        <tbody>
          {styles.map((style) => (
            <tr key={style}>
              <th scope="row">
                <code className="jgl-code">.jgl-{style}</code>
              </th>
              <td>
                <span className={`jgl-${style}`}>The quick brown fox</span>
              </td>
              <td>
                {value(style, 'size')} / {value(style, 'line-height')}
              </td>
              <td>{value(style, 'weight')}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
