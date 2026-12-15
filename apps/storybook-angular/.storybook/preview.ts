import { jagelPreview } from '@jagel/storybook-config/preview';
import type { Preview } from '@storybook/angular';

// The styles (@jagel/ui-css) are in angular.json.
// `tags` is written here because Storybook reads it without running the file.
const preview: Preview = { ...jagelPreview, tags: ['autodocs'] };

export default preview;
