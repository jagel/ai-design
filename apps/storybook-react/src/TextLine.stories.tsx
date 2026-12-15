import { argTypesOf, docsOf, fixed } from '@jagel/storybook-config/api';
import { TextLine } from '@jagel/ui-react';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: 'Components/TextLine',
  component: TextLine,
  argTypes: argTypesOf('react', 'TextLine'),
  parameters: docsOf('react', 'TextLine'),
  args: { label: 'Full name' },
} satisfies Meta<typeof TextLine>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A text field with a floating label. The label moves up when the field has focus or a value. */
export const Default: Story = {
  args: { label: 'Full name', helper: '', error: '', type: 'text' },
};

/** Use `helper` to explain the field before anything goes wrong. */
export const WithHelper: Story = {
  parameters: fixed,
  render: () => <TextLine label="Email" type="email" helper="We only use it to send receipts." />,
};

/**
 * A string in `error` replaces the helper. Show it after the user leaves the field or submits, never on the first
 * keystroke.
 */
export const WithError: Story = {
  parameters: fixed,
  render: () => (
    <TextLine
      label="Username"
      defaultValue="a"
      helper="3 to 20 letters or numbers"
      error="Use 3 to 20 letters or numbers"
    />
  ),
};

/** Use the right `type` and `autoComplete`, so browsers, phones and password managers can help. */
export const Types: Story = {
  parameters: fixed,
  render: () => (
    <div className="jgl-stack" data-gap="6">
      <TextLine label="Email" type="email" autoComplete="email" />
      <TextLine label="Password" type="password" autoComplete="current-password" />
      <TextLine label="Search" type="search" />
      <TextLine label="Phone" type="tel" autoComplete="tel" />
    </div>
  ),
};

/** The native `disabled` attribute, for a value the user can't change here. */
export const Disabled: Story = {
  parameters: fixed,
  render: () => <TextLine label="Account ID" defaultValue="ACME-2041" disabled />,
};
