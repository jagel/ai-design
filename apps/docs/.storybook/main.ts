import type { StorybookConfig } from '@storybook/react-vite';
import remarkGfm from 'remark-gfm';

const config: StorybookConfig = {
  framework: '@storybook/react-vite',
  stories: ['../src/**/*.mdx'],
  addons: [
    // GFM: Markdown tables.
    {
      name: '@storybook/addon-docs',
      options: { mdxPluginOptions: { mdxCompileOptions: { remarkPlugins: [remarkGfm] } } },
    },
    '@storybook/addon-a11y',
  ],
  storySorts: [
    {
      order: [
        'Introduction',
        'Themes',
        'Foundations',
        ['Color', 'Typography', 'Space and sizing', 'Elevation', 'Icons'],
        'Design rules',
        'Changelog',
      ],
    },
  ],
  features: { backgrounds: false },
  core: { disableTelemetry: true },
  // The built site holds the other two Storybooks in react/ and angular/ (scripts/site.mjs). Relative, so it works
  // under any path, such as https://jagel.github.io/ai-design/.
  refs: (_config, { configType }) => {
    const dev = configType === 'DEVELOPMENT';
    return {
      react: { title: 'React', url: dev ? 'http://localhost:6007' : './react' },
      angular: { title: 'Angular', url: dev ? 'http://localhost:6008' : './angular' },
    };
  },
};

export default config;
