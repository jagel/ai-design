import { Markdown } from '@storybook/addon-docs/blocks';

// Changesets writes these files at the first release. Until then the list is empty, and that's fine.
const files = import.meta.glob<string>('../../../../packages/*/CHANGELOG.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

/** The changelog of each package, or a note while there are none. */
export function Changelog() {
  const entries = Object.entries(files).sort(([a], [b]) => a.localeCompare(b));
  if (!entries.length) return <p>No version has been released yet. The changes of each release will be listed here.</p>;
  return entries.map(([path, text]) => (
    // Each file starts with its package name as a # heading: one level down, under the page's own.
    <Markdown key={path}>{text.replace(/^(#+) /gm, '#$1 ')}</Markdown>
  ));
}
