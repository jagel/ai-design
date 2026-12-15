import { onTheme } from '@jagel/storybook-config/preview';
import { ThemeProvider, useTheme } from '@jagel/ui-react';
import type { Decorator } from '@storybook/react-vite';
import { useEffect } from 'react';

function FollowToolbar() {
  const { setTheme } = useTheme();
  useEffect(() => onTheme(setTheme), [setTheme]);
  return null;
}

/** For the theme stories: a ThemeProvider that follows the toolbar switcher and stores nothing. */
export const withThemeProvider: Decorator = (Story) => (
  <ThemeProvider storageKey={null} defaultTheme={document.documentElement.dataset.theme as 'jagel-dark'}>
    <FollowToolbar />
    <Story />
  </ThemeProvider>
);
