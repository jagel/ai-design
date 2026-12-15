import { argTypesOf, docsOf, fixed } from '@jagel/storybook-config/api';
import { JglIcon } from '@jagel/ui-angular';
import { phStar, phCheckCircle } from '@jagel/ui-angular/icons';
import { argsToTemplate, moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';

const meta: Meta<JglIcon> = {
  title: 'Components/Icon',
  component: JglIcon,
  decorators: [moduleMetadata({ imports: [JglIcon] })],
  argTypes: argTypesOf('angular', 'JglIcon'),
  parameters: docsOf('angular', 'JglIcon'),
};

export default meta;
type Story = StoryObj<JglIcon>;

/** A Phosphor icon with the Jagel defaults: 20px, regular weight, and the color of the text around it. */
export const Default: Story = {
  args: { icon: phStar, size: 'md', weight: 'regular' },
  render: (args) => ({
    props: args,
    template: `<jgl-icon ${argsToTemplate(args)} />`,
  }),
};

/** `sm` / `md` / `lg` are 17, 20 and 23px, and match the control sizes. */
export const Sizes: Story = {
  parameters: fixed,
  render: () => ({
    props: { phStar },
    template: `
      <div class="jgl-cluster" data-gap="3">
        <jgl-icon [icon]="phStar" size="sm" />
        <jgl-icon [icon]="phStar" />
        <jgl-icon [icon]="phStar" size="lg" />
      </div>`,
  }),
};

/** `regular` is the default. Use `fill` only for a selected state, such as a starred item. */
export const Weights: Story = {
  parameters: fixed,
  render: () => ({
    props: { phStar },
    template: `
      <div class="jgl-cluster" data-gap="3">
        <jgl-icon [icon]="phStar" />
        <jgl-icon [icon]="phStar" weight="fill" />
      </div>`,
  }),
};

/** Next to text that says the same thing, an icon is decorative: no `label`, and screen readers skip it. */
export const Decorative: Story = {
  parameters: fixed,
  render: () => ({
    props: { phCheckCircle },
    template: `
      <span class="jgl-cluster" data-gap="2">
        <jgl-icon [icon]="phCheckCircle" size="sm" />
        All changes saved
      </span>`,
  }),
};

/** An icon that stands alone and means something needs a `label`. Screen readers then announce it as an image. */
export const Labelled: Story = {
  parameters: fixed,
  render: () => ({
    props: { phStar },
    template: `<jgl-icon [icon]="phStar" weight="fill" label="Starred" />`,
  }),
};
