# Task: Foundations pages (story #41)

IMPORTANT: when you write a file, put its FULL path from the repository root on the line before the code block, exactly as written here, not just the file name.

Write 1 React block and 4 MDX pages for the docs site. Copy the structure and tone of the read-only page `apps/docs/src/foundations/Color.mdx`: imports, `<Meta title="Foundations/..." />`, one `#` heading, a short intro, then `##` sections with 1 to 3 sentences and a table block.

Rules:
- NEVER type a token value (no px, no hex, no ms, no font weight numbers) in a page. The blocks show the values. The only numbers allowed are the ones given in this task.
- Short, plain sentences. Use only the facts given below. Don't invent rules.
- Do not use code fences in the pages. For code, use `<Source dark language="tsx" code={...} />` from '@storybook/addon-docs/blocks' as described below.
- `<TokenTable prefix="space" sample="width" />` (from '../blocks/TokenTable', see the read-only file) shows every `--jgl-space-*` token with its value and a drawing.

## File 1: apps/docs/src/blocks/TypeTable.tsx

A component `TypeTable` without props, written like the read-only `apps/docs/src/blocks/TokenTable.tsx` (same wrapper `<div className="docs-table sb-unstyled">`, same thead and tbody, `scope` on every `<th>`).
- The style names: `const styles = [...new Set(tokenNames.filter((n) => n.startsWith('text-')).map((n) => n.split('-')[1] as string))];` (tokenNames, tokenValue and defaultTheme from './tokens').
- A helper `const value = (style: string, part: string) => tokenValue(`text-${style}-${part}`, defaultTheme);`
- Columns: Class, Example, Size / line height, Weight.
- One row per style: a row header with `<code className="jgl-code">.jgl-{style}</code>`; a cell with `<span className={`jgl-${style}`}>The quick brown fox</span>`; a cell with `{value(style, 'size')} / {value(style, 'line-height')}`; a cell with `{value(style, 'weight')}`.

## File 2: apps/docs/src/foundations/Typography.mdx  (title "Foundations/Typography")

Facts: Two fonts, Inter for the interface and JetBrains Mono for code (`--jgl-font-sans`, `--jgl-font-mono`). Each text style is one class from `@jagel/ui-css` that sets font, size, line height, weight, letter spacing and case together. Headings are never bold: hierarchy comes from size and space. Pick the class by how the text should look, and the HTML element by what the text is (an `<h2>` can have the class `jgl-title`). `jgl-muted` and `jgl-subtle` change only the color, for secondary text and hints.
Sections: "Text styles" with `<TypeTable />`; "Fonts" with `<TokenTable prefix="font" />`; "Color" with the jgl-muted / jgl-subtle fact and one live example: `<p className="jgl-body">Body text</p>`, `<p className="jgl-body jgl-muted">Secondary text</p>`, `<p className="jgl-body jgl-subtle">A hint</p>` inside `<div className="sb-unstyled jgl-stack" data-gap="2">`.

## File 3: apps/docs/src/foundations/SpaceAndSizing.mdx  (title "Foundations/Space and sizing")

Facts: The layout is compact and aligned to the left. Use the space steps for gaps, padding and margins. `jgl-stack` (a column) and `jgl-cluster` (a row that wraps) take `data-gap` with a step number: 1, 2, 3, 4, 6, 8, 12 or 16; the default is 4. Radii: `sm` for tags, `md` for fields and menu items, `lg` for cards and popovers, `full` for buttons and chips. Control sizes: `sm`, `md` and `lg` are the heights of Button and IconButton, so controls in one row line up when they have the same size.
Sections: "Space" with `<TokenTable prefix="space" sample="width" />`; "Radius" with `<TokenTable prefix="radius" sample="radius" />`; "Control sizes" with `<TokenTable prefix="control" sample="height" />`.

## File 4: apps/docs/src/foundations/Elevation.mdx  (title "Foundations/Elevation")

Facts: Three shadows: `sm` for resting cards, code blocks and tables; `md` for menus, dropdown lists and navbar panels; `lg` for drawers and dialogs, the top layer only. Never stack shadows. Each shadow is a thin edge plus, for `md` and `lg`, a soft shadow. The ring keeps the edge visible in the dark theme, where a shadow is hard to see. The values change with the theme, so use the variables and don't write your own shadow. Raised things also use a higher surface color (see the Color page).
Sections: "Shadows" with `<TokenTable prefix="shadow" sample="shadow" />`; "Surfaces" with one sentence that points to the Color page.

## File 5: apps/docs/src/foundations/Icons.mdx  (title "Foundations/Icons")

Facts: Icons are Phosphor icons (link https://phosphoricons.com). Sizes are `sm`, `md` (the default) and `lg`, and match the control sizes. The weight is `regular`; `fill` is only for a selected state. An icon takes the text color around it, so never give it its own color. Accessibility: next to text, an icon is decorative and screen readers skip it; an icon that stands alone and means something needs a `label`; a button with only an icon is an IconButton, whose `label` is required.
Sections: "Sizes and weight" with a live row `<div className="sb-unstyled jgl-cluster" data-gap="3">` holding `<Icon icon={StarIcon} size="sm" />`, `<Icon icon={StarIcon} />`, `<Icon icon={StarIcon} size="lg" />`, `<Icon icon={StarIcon} weight="fill" label="Starred" />` (Icon from '@jagel/ui-react', StarIcon from '@phosphor-icons/react'); "Accessibility"; "In React" with a Source block showing the two imports (`import { Icon } from '@jagel/ui-react';` and `import { StarIcon } from '@phosphor-icons/react';`) and `<Icon icon={StarIcon} size="sm" />`; "In Angular" with a Source block (language="ts") showing `import { JglIcon } from '@jagel/ui-angular';`, `import { phStar } from '@jagel/ui-angular/icons';`, and a comment line `// in the class: protected readonly phStar = phStar;` and a comment line `// in the template: <jgl-icon [icon]="phStar" size="sm" />`.
