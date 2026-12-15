import { argTypesOf, docsOf, fixed } from '@jagel/storybook-config/api';
import { JglTextLine } from '@jagel/ui-angular';
import { argsToTemplate, moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';

const meta: Meta<JglTextLine> = {
  title: 'Components/TextLine',
  component: JglTextLine,
  decorators: [moduleMetadata({ imports: [JglTextLine] })],
  argTypes: argTypesOf('angular', 'JglTextLine'),
  parameters: docsOf('angular', 'JglTextLine'),
};

export default meta;
type Story = StoryObj<JglTextLine>;

/** A text field with a floating label. The label moves up when the field has focus or a value. */
export const Default: Story = {
  args: { label: 'Full name', helper: '', error: '', type: 'text' },
  render: (args) => ({
    props: args,
    template: `<jgl-text-line ${argsToTemplate(args)} />`,
  }),
};

/** Use `helper` to explain the field before anything goes wrong. */
export const WithHelper: Story = {
  parameters: fixed,
  render: () => ({
    template: `<jgl-text-line label="Email" type="email" helper="We only use it to send receipts." />`,
  }),
};

/**
 * A string in `error` replaces the helper. Show it after the user leaves the field or submits, never on the first
 * keystroke.
 */
export const WithError: Story = {
  parameters: fixed,
  render: () => ({
    template: `
      <jgl-text-line
        label="Username"
        value="a"
        helper="3 to 20 letters or numbers"
        error="Use 3 to 20 letters or numbers"
      />`,
  }),
};

/** Use the right `type` and `autocomplete`, so browsers, phones and password managers can help. */
export const Types: Story = {
  parameters: fixed,
  render: () => ({
    template: `
      <div class="jgl-stack" data-gap="6">
        <jgl-text-line label="Email" type="email" autocomplete="email" />
        <jgl-text-line label="Password" type="password" autocomplete="current-password" />
        <jgl-text-line label="Search" type="search" />
        <jgl-text-line label="Phone" type="tel" autocomplete="tel" />
      </div>`,
  }),
};

/** The native `disabled` attribute, for a value the user can't change here. */
export const Disabled: Story = {
  parameters: fixed,
  render: () => ({
    template: `<jgl-text-line label="Account ID" value="ACME-2041" disabled />`,
  }),
};
