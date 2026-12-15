import { onTheme, setTheme } from '@jagel/storybook-config/preview';
import { Button } from '@jagel/ui-react';
import { defaultTheme, themes, type Theme } from '@jagel/ui-tokens';
import { useEffect, useState } from 'react';

/** Changes the theme of the whole site, like the switcher in the toolbar. */
export function ThemeSwitcher() {
  const [current, setCurrent] = useState<Theme>(defaultTheme);
  useEffect(() => onTheme(setCurrent), []);
  return (
    <div className="docs-live sb-unstyled jgl-cluster" data-gap="2" role="group" aria-label="Theme">
      {themes.map((theme) => (
        <Button
          key={theme}
          variant={theme === current ? 'soft' : 'outline'}
          aria-pressed={theme === current}
          onClick={() => setTheme(theme)}
        >
          {theme}
        </Button>
      ))}
    </div>
  );
}
