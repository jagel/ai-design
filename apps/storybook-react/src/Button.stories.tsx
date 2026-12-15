import { argTypesOf, docsOf, fixed } from '@jagel/storybook-config/api';
import { Button, Icon } from '@jagel/ui-react';
import { DownloadSimpleIcon } from '@phosphor-icons/react';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: 'Components/Button',
  component: Button,
  argTypes: argTypesOf('react', 'Button'),
  parameters: docsOf('react', 'Button'),
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The default is an outline Button in the primary color. Change the options in the Controls panel. */
export const Default: Story = {
  args: { children: 'Save draft', size: 'md', color: 'primary', variant: 'outline', block: false },
};

/**
 * `outline` is the default and `ghost` is for the quiet action. Use `solid` for the single most important action
 * in the view, and `soft` for a secondary action that needs more weight than `ghost`.
 */
export const Variants: Story = {
  parameters: fixed,
  render: () => (
    <div className="jgl-cluster" data-gap="3">
      <Button>Outline</Button>
      <Button variant="solid">Solid</Button>
      <Button variant="soft">Soft</Button>
      <Button variant="ghost">Ghost</Button>
    </div>
  ),
};

/** Sizes match the other controls in the row: `sm` in dense toolbars and tables, `lg` for a lone call to action. */
export const Sizes: Story = {
  parameters: fixed,
  render: () => (
    <div className="jgl-cluster" data-gap="3">
      <Button size="sm">Small</Button>
      <Button>Medium</Button>
      <Button size="lg">Large</Button>
    </div>
  ),
};

/** `primary` for almost everything. `error` is only for actions that delete or can't be undone. */
export const Colors: Story = {
  parameters: fixed,
  render: () => (
    <div className="jgl-cluster" data-gap="3">
      <Button>Primary</Button>
      <Button color="secondary">Secondary</Button>
      <Button color="warning">Warning</Button>
      <Button color="error">Delete project</Button>
    </div>
  ),
};

/** Put an `<Icon size="sm" />` before the text. The icon takes the button's text color. */
export const WithIcon: Story = {
  parameters: fixed,
  render: () => (
    <Button>
      <Icon icon={DownloadSimpleIcon} size="sm" />
      Export CSV
    </Button>
  ),
};

/** The native `disabled` attribute: use it while the action runs or can't be used yet. */
export const Disabled: Story = {
  parameters: fixed,
  render: () => (
    <div className="jgl-cluster" data-gap="3">
      <Button disabled>Saving…</Button>
      <Button variant="solid" disabled>
        Publishing…
      </Button>
    </div>
  ),
};

/** A link that looks like a button is a plain `<a>` with the CSS classes: `Button` always renders a `<button>`. */
export const Link: Story = {
  parameters: fixed,
  render: () => (
    <a className="jgl-btn" data-variant="ghost" href="#docs">
      Read the docs
    </a>
  ),
};
