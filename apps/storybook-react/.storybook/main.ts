import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  framework: '@storybook/react-vite',
  stories: ['../src/**/*.stories.tsx'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  features: { backgrounds: false },
  core: { disableTelemetry: true },
  // Props tables come from the source through @jagel/storybook-config/api, not from docgen of the built package.
  typescript: { reactDocgen: false },
};

export default config;
