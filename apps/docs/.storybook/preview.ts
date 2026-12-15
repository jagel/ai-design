import '@jagel/ui-css';
import '@jagel/ui-css/fonts.css';
import '../src/blocks/blocks.css';
import { jagelPreview } from '@jagel/storybook-config/preview';
import type { Preview } from '@storybook/react-vite';

const preview: Preview = {
  ...jagelPreview,
  parameters: {
    ...jagelPreview.parameters,
    options: {
      storySort: {
        order: [
          'Introduction',
          'Themes',
          'Foundations',
          ['Color', 'Typography', 'Space and sizing', 'Elevation', 'Icons'],
          'Design rules',
          'Changelog',
        ],
      },
    },
  },
};

export default preview;
