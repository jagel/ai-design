import { argTypesOf, docsOf, fixed } from '@jagel/storybook-config/api';
import { Button, Icon, IconButton, ThemeProvider, useTheme, type Theme } from '@jagel/ui-react';
import { MoonIcon, SunIcon } from '@phosphor-icons/react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { withThemeProvider } from '../.storybook/with-theme-provider';

const meta = {
  title: 'Components/Theme',
  component: ThemeProvider,
  decorators: [withThemeProvider],
  argTypes: argTypesOf('react', 'ThemeProvider'),
  parameters: docsOf('react', 'ThemeProvider'),
} satisfies Meta<typeof ThemeProvider>;

export default meta;
type Story = StoryObj<typeof meta>;

const LABELS: Record<Theme, string> = {
  'jagel-dark': 'Dark',
  'jagel-light': 'Light',
};

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const dark = theme === 'jagel-dark';
  return (
    <IconButton
      label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      onClick={() => setTheme(dark ? 'jagel-light' : 'jagel-dark')}
    >
      <Icon icon={dark ? SunIcon : MoonIcon} />
    </IconButton>
  );
}

function AppearanceSetting() {
  const { theme, setTheme, themes } = useTheme();
  return (
    <div className="jgl-cluster" data-gap="2">
      {themes.map((t) => (
        <Button
          key={t}
          variant={t === theme ? 'soft' : 'outline'}
          aria-pressed={t === theme}
          onClick={() => setTheme(t)}
        >
          {LABELS[t]}
        </Button>
      ))}
    </div>
  );
}

/** A switch for the header. Its label says what it will do, so it names the other theme. */
export const Toggle: Story = {
  parameters: fixed,
  render: () => <ThemeToggle />,
};

/**
 * A setting with every theme as a button. The list comes from the theme API, so a new theme shows up without changing
 * this code.
 */
export const AllThemes: Story = {
  parameters: fixed,
  render: () => <AppearanceSetting />,
};
