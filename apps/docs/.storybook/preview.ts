import '@jagel/ui-css';
import '@jagel/ui-css/fonts.css';
import '../src/blocks/blocks.css';
import { jagelPreview } from '@jagel/storybook-config/preview';
import type { Preview } from '@storybook/react-vite';
import { Code } from '../src/blocks/Code';

const preview: Preview = {
  ...jagelPreview,
  parameters: {
    ...jagelPreview.parameters,
    docs: { ...jagelPreview.parameters?.docs, components: { code: Code } },
  },
};

export default preview;
