import '@jagel/ui-css';
import '@jagel/ui-css/fonts.css';
import { jagelPreview } from '@jagel/storybook-config/preview';
import type { Preview } from '@storybook/react-vite';

// `tags` is written here because Storybook reads it without running the file.
const preview: Preview = { ...jagelPreview, tags: ['autodocs'] };

export default preview;
