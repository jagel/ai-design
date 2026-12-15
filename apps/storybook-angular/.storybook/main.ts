import { fileURLToPath } from 'node:url';
import type { StorybookConfig } from '@storybook/angular';

const config: StorybookConfig = {
  framework: '@storybook/angular',
  stories: ['../src/**/*.stories.ts'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  features: { backgrounds: false },
  core: { disableTelemetry: true },
  // One copy of each Angular package. zone.js (a Storybook peer) makes pnpm install a second @angular/core for this
  // app, and the built @jagel/ui-angular would load its own: two Angulars on one page break inject(). So look in this
  // app's node_modules first. (@jagel/ui-angular itself resolves through the paths in tsconfig.json.)
  webpackFinal: (webpack) => {
    webpack.resolve ??= {};
    webpack.resolve.modules = [
      fileURLToPath(new URL('../node_modules', import.meta.url)),
      ...(webpack.resolve.modules ?? ['node_modules']),
    ];
    return webpack;
  },
};

export default config;
