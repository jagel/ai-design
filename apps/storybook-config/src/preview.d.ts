import type { Theme } from '@jagel/ui-tokens';
import type { GlobalTypes, Parameters } from 'storybook/internal/types';

export declare const jagelPreview: {
  initialGlobals: { theme: string };
  globalTypes: GlobalTypes;
  parameters: Parameters;
};

export declare function onTheme(listener: (theme: Theme) => void): () => void;
export declare function setTheme(theme: Theme): void;
