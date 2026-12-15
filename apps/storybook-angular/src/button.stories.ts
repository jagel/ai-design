import { argTypesOf, docsOf, fixed } from '@jagel/storybook-config/api';
import { JglButton, JglIcon } from '@jagel/ui-angular';
import { phDownloadSimple } from '@jagel/ui-angular/icons';
import { argsToTemplate, moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';

const meta: Meta<JglButton> = {
  title: 'Components/Button',
  component: JglButton,
  decorators: [moduleMetadata({ imports: [JglButton, JglIcon] })],
  argTypes: argTypesOf('angular', 'JglButton'),
  parameters: docsOf('angular', 'JglButton'),
};

export default meta;
type Story = StoryObj<JglButton>;

/** The default is an outline button in the primary color. Change the options in the Controls panel. */
export const Default: Story = {
  args: { size: 'md', color: 'primary', variant: 'outline', block: false, type: 'button' },
  render: (args) => ({
    props: args,
    template: `<button jgl-button ${argsToTemplate(args)}>Save draft</button>`,
  }),
};

/**
 * `outline` is the default and `ghost` is for the quiet action. Use `solid` for the single most important action
 * in the view, and `soft` for a secondary action that needs more weight than `ghost`.
 */
export const Variants: Story = {
  parameters: fixed,
  render: () => ({
    template: `
      <div class="jgl-cluster" data-gap="3">
        <button jgl-button>Outline</button>
        <button jgl-button variant="solid">Solid</button>
        <button jgl-button variant="soft">Soft</button>
        <button jgl-button variant="ghost">Ghost</button>
      </div>`,
  }),
};

/** Sizes match the other controls in the row: `sm` in dense toolbars and tables, `lg` for a lone call to action. */
export const Sizes: Story = {
  parameters: fixed,
  render: () => ({
    template: `
      <div class="jgl-cluster" data-gap="3">
        <button jgl-button size="sm">Small</button>
        <button jgl-button>Medium</button>
        <button jgl-button size="lg">Large</button>
      </div>`,
  }),
};

/** `primary` for almost everything. `error` is only for actions that delete or can't be undone. */
export const Colors: Story = {
  parameters: fixed,
  render: () => ({
    template: `
      <div class="jgl-cluster" data-gap="3">
        <button jgl-button>Primary</button>
        <button jgl-button color="secondary">Secondary</button>
        <button jgl-button color="warning">Warning</button>
        <button jgl-button color="error">Delete project</button>
      </div>`,
  }),
};

/** Put a `<jgl-icon size="sm" />` before the text. The icon takes the button's text color. */
export const WithIcon: Story = {
  parameters: fixed,
  render: () => ({
    props: { phDownloadSimple },
    template: `
      <button jgl-button>
        <jgl-icon [icon]="phDownloadSimple" size="sm" />
        Export CSV
      </button>`,
  }),
};

/** The native `disabled` attribute: use it while the action runs or can't be used yet. */
export const Disabled: Story = {
  parameters: fixed,
  render: () => ({
    template: `
      <div class="jgl-cluster" data-gap="3">
        <button jgl-button disabled>Saving…</button>
        <button jgl-button variant="solid" disabled>Publishing…</button>
      </div>`,
  }),
};

/** On an `<a>`, `jgl-button` keeps the link (`href`, `routerLink`) and only adds the look. */
export const Link: Story = {
  parameters: fixed,
  render: () => ({
    template: `<a jgl-button variant="ghost" href="#docs">Read the docs</a>`,
  }),
};
