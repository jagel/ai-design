import { CodeOrSourceMdx, Source } from '@storybook/addon-docs/blocks';
import type { ComponentProps } from 'react';

type SourceProps = ComponentProps<typeof Source>;

/** Inline code and code fences on the pages. Fences are dark in both themes, like the code under the stories. */
export function Code({ className, children }: ComponentProps<typeof CodeOrSourceMdx>) {
  const language = className?.replace('language-', '') as SourceProps['language'];
  if (!language || typeof children !== 'string') return <CodeOrSourceMdx>{children}</CodeOrSourceMdx>;
  return <Source dark language={language} code={children} />;
}
