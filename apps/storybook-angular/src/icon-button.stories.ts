import { argTypesOf, docsOf, fixed } from '@jagel/storybook-config/api';
import { JglIconButton, JglIcon } from '@jagel/ui-angular';
import {
  phPencilSimple,
  phGear,
  phFunnel,
  phPlus,
  phBell,
  phChatCircle,
  phInfo,
  phTrash,
  phShareNetwork,
  phArchive,
  phStar,
} from '@jagel/ui-angular/icons';
import { argsToTemplate, moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';

const meta: Meta<JglIconButton> = {
  title: 'Components/IconButton',
  component: JglIconButton,
  decorators: [moduleMetadata({ imports: [JglIconButton, JglIcon] })],
  argTypes: argTypesOf('angular', 'JglIconButton'),
  parameters: docsOf('angular', 'JglIconButton'),
};

export default meta;
type Story = StoryObj<JglIconButton>;

/** One icon and no text. The `label` is required: it's the accessible name and the tooltip. */
export const Default: Story = {
  args: { label: 'Edit', size: 'md', color: 'neutral', variant: 'ghost', tooltipPlacement: 'top' },
  render: (args) => ({
    props: { ...args, phPencilSimple },
    template: `<button jgl-icon-button ${argsToTemplate(args)}><jgl-icon [icon]="phPencilSimple" /></button>`,
  }),
};

/** `ghost` is the default. Use `solid` for at most one action in the view. */
export const Variants: Story = {
  parameters: fixed,
  render: () => ({
    props: { phPencilSimple, phGear, phFunnel, phPlus },
    template: `
      <div class="jgl-cluster" data-gap="3">
        <button jgl-icon-button label="Edit"><jgl-icon [icon]="phPencilSimple" /></button>
        <button jgl-icon-button label="Settings" variant="outline"><jgl-icon [icon]="phGear" /></button>
        <button jgl-icon-button label="Filter" variant="soft"><jgl-icon [icon]="phFunnel" /></button>
        <button jgl-icon-button label="Add item" variant="solid"><jgl-icon [icon]="phPlus" /></button>
      </div>`,
  }),
};

/** Sizes match the Button next to it. Give the icon the same size as the button. */
export const Sizes: Story = {
  parameters: fixed,
  render: () => ({
    props: { phPencilSimple },
    template: `
      <div class="jgl-cluster" data-gap="3">
        <button jgl-icon-button label="Edit, small" size="sm"><jgl-icon [icon]="phPencilSimple" size="sm" /></button>
        <button jgl-icon-button label="Edit, medium"><jgl-icon [icon]="phPencilSimple" /></button>
        <button jgl-icon-button label="Edit, large" size="lg"><jgl-icon [icon]="phPencilSimple" size="lg" /></button>
      </div>`,
  }),
};

/** `neutral` is the default and fits most toolbars. Use `error` only for actions that delete or can't be undone. */
export const Colors: Story = {
  parameters: fixed,
  render: () => ({
    props: { phPencilSimple, phStar, phShareNetwork, phArchive, phTrash },
    template: `
      <div class="jgl-cluster" data-gap="3">
        <button jgl-icon-button label="Edit"><jgl-icon [icon]="phPencilSimple" /></button>
        <button jgl-icon-button label="Star" color="primary"><jgl-icon [icon]="phStar" /></button>
        <button jgl-icon-button label="Share" color="secondary"><jgl-icon [icon]="phShareNetwork" /></button>
        <button jgl-icon-button label="Archive" color="warning"><jgl-icon [icon]="phArchive" /></button>
        <button jgl-icon-button label="Delete" color="error"><jgl-icon [icon]="phTrash" /></button>
      </div>`,
  }),
};

/** A count in the corner. It's hidden at 0, so you can always pass the number. */
export const Badge: Story = {
  parameters: fixed,
  render: () => ({
    props: { phBell, phChatCircle },
    template: `
      <div class="jgl-cluster" data-gap="3">
        <button jgl-icon-button label="Notifications" [badge]="3"><jgl-icon [icon]="phBell" /></button>
        <button jgl-icon-button label="Messages" [badge]="0"><jgl-icon [icon]="phChatCircle" /></button>
      </div>`,
  }),
};

/** The tooltip shows above the button on hover and focus. Use `bottom` for buttons at the top of the page. */
export const TooltipPlacement: Story = {
  parameters: fixed,
  render: () => ({
    props: { phInfo },
    template: `
      <div class="jgl-cluster" data-gap="3">
        <button jgl-icon-button label="Tooltip above"><jgl-icon [icon]="phInfo" /></button>
        <button jgl-icon-button label="Tooltip below" tooltipPlacement="bottom"><jgl-icon [icon]="phInfo" /></button>
      </div>`,
  }),
};

/** The native `disabled` attribute. */
export const Disabled: Story = {
  parameters: fixed,
  render: () => ({
    props: { phTrash },
    template: `<button jgl-icon-button label="Delete" color="error" disabled><jgl-icon [icon]="phTrash" /></button>`,
  }),
};
