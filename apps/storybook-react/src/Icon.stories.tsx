import { argTypesOf, docsOf, fixed } from '@jagel/storybook-config/api';
import { Icon } from '@jagel/ui-react';
import { StarIcon, CheckCircleIcon } from '@phosphor-icons/react';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta = {
  title: 'Components/Icon',
  component: Icon,
  argTypes: argTypesOf('react', 'Icon'),
  parameters: docsOf('react', 'Icon'),
  args: { icon: StarIcon },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A Phosphor icon with the Jagel defaults: 20px, regular weight, and the color of the text around it. */
export const Default: Story = {
  args: { icon: StarIcon, size: 'md', weight: 'regular' },
};

/** `sm` / `md` / `lg` are 17, 20 and 23px, and match the control sizes. */
export const Sizes: Story = {
  parameters: fixed,
  render: () => (
    <div className="jgl-cluster" data-gap="3">
      <Icon icon={StarIcon} size="sm" />
      <Icon icon={StarIcon} />
      <Icon icon={StarIcon} size="lg" />
    </div>
  ),
};

/** `regular` is the default. Use `fill` only for a selected state, such as a starred item. */
export const Weights: Story = {
  parameters: fixed,
  render: () => (
    <div className="jgl-cluster" data-gap="3">
      <Icon icon={StarIcon} />
      <Icon icon={StarIcon} weight="fill" />
    </div>
  ),
};

/** Next to text that says the same thing, an icon is decorative: no `label`, and screen readers skip it. */
export const Decorative: Story = {
  parameters: fixed,
  render: () => (
    <span className="jgl-cluster" data-gap="2">
      <Icon icon={CheckCircleIcon} size="sm" />
      All changes saved
    </span>
  ),
};

/** An icon that stands alone and means something needs a `label`. Screen readers then announce it as an image. */
export const Labelled: Story = {
  parameters: fixed,
  render: () => <Icon icon={StarIcon} weight="fill" label="Starred" />,
};
