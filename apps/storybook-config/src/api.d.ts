import type { ArgTypes } from 'storybook/internal/types';

export type Framework = 'react' | 'angular';
export declare function argTypesOf(framework: Framework, component: string): ArgTypes;
export declare function docsOf(
  framework: Framework,
  component: string,
): { docs: { description: { component: string } } };
export declare const fixed: { controls: { disable: true } };
