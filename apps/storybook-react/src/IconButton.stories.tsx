import { argTypesOf, docsOf, fixed } from '@jagel/storybook-config/api';
import { IconButton, Icon } from '@jagel/ui-react';
import {
  PencilSimpleIcon,
  GearIcon,
  FunnelIcon,
  PlusIcon,
  BellIcon,
  ChatCircleIcon,
  InfoIcon,
  TrashIcon,
  ShareNetworkIcon,
  ArchiveIcon,
  StarIcon,
} from '@phosphor-icons/react';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: 'Components/IconButton',
  component: IconButton,
  argTypes: argTypesOf('react', 'IconButton'),
  parameters: docsOf('react', 'IconButton'),
  args: { label: 'Edit', children: <Icon icon={PencilSimpleIcon} /> },
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

/** One icon and no text. The `label` is required: it's the accessible name and the tooltip. */
export const Default: Story = {
  args: { label: 'Edit', size: 'md', color: 'neutral', variant: 'ghost', tooltipPlacement: 'top' },
};

/** `ghost` is the default. Use `solid` for at most one action in the view. */
export const Variants: Story = {
  parameters: fixed,
  render: () => (
    <div className="jgl-cluster" data-gap="3">
      <IconButton label="Edit">
        <Icon icon={PencilSimpleIcon} />
      </IconButton>
      <IconButton label="Settings" variant="outline">
        <Icon icon={GearIcon} />
      </IconButton>
      <IconButton label="Filter" variant="soft">
        <Icon icon={FunnelIcon} />
      </IconButton>
      <IconButton label="Add item" variant="solid">
        <Icon icon={PlusIcon} />
      </IconButton>
    </div>
  ),
};

/** Sizes match the Button next to it. Give the icon the same size as the button. */
export const Sizes: Story = {
  parameters: fixed,
  render: () => (
    <div className="jgl-cluster" data-gap="3">
      <IconButton label="Edit, small" size="sm">
        <Icon icon={PencilSimpleIcon} size="sm" />
      </IconButton>
      <IconButton label="Edit, medium">
        <Icon icon={PencilSimpleIcon} />
      </IconButton>
      <IconButton label="Edit, large" size="lg">
        <Icon icon={PencilSimpleIcon} size="lg" />
      </IconButton>
    </div>
  ),
};

/** `neutral` is the default and fits most toolbars. Use `error` only for actions that delete or can't be undone. */
export const Colors: Story = {
  parameters: fixed,
  render: () => (
    <div className="jgl-cluster" data-gap="3">
      <IconButton label="Edit">
        <Icon icon={PencilSimpleIcon} />
      </IconButton>
      <IconButton label="Star" color="primary">
        <Icon icon={StarIcon} />
      </IconButton>
      <IconButton label="Share" color="secondary">
        <Icon icon={ShareNetworkIcon} />
      </IconButton>
      <IconButton label="Archive" color="warning">
        <Icon icon={ArchiveIcon} />
      </IconButton>
      <IconButton label="Delete" color="error">
        <Icon icon={TrashIcon} />
      </IconButton>
    </div>
  ),
};

/** A count in the corner. It's hidden at 0, so you can always pass the number. */
export const Badge: Story = {
  parameters: fixed,
  render: () => (
    <div className="jgl-cluster" data-gap="3">
      <IconButton label="Notifications" badge={3}>
        <Icon icon={BellIcon} />
      </IconButton>
      <IconButton label="Messages" badge={0}>
        <Icon icon={ChatCircleIcon} />
      </IconButton>
    </div>
  ),
};

/** The tooltip shows above the button on hover and focus. Use `bottom` for buttons at the top of the page. */
export const TooltipPlacement: Story = {
  parameters: fixed,
  render: () => (
    <div className="jgl-cluster" data-gap="3">
      <IconButton label="Tooltip above">
        <Icon icon={InfoIcon} />
      </IconButton>
      <IconButton label="Tooltip below" tooltipPlacement="bottom">
        <Icon icon={InfoIcon} />
      </IconButton>
    </div>
  ),
};

/** The native `disabled` attribute. */
export const Disabled: Story = {
  parameters: fixed,
  render: () => (
    <IconButton label="Delete" color="error" disabled>
      <Icon icon={TrashIcon} />
    </IconButton>
  ),
};
