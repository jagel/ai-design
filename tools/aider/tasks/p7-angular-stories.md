# Task: Angular stories for JglIcon, JglIconButton and JglTextLine (story #41)

IMPORTANT: when you write a file, put its FULL path from the repository root on the line before the code block, exactly as written here, not just the file name.

Write 3 Storybook story files for Angular. Copy the structure of the read-only file `apps/storybook-angular/src/button.stories.ts` exactly. The read-only file `apps/storybook-react/src/IconButton.stories.tsx` (and Icon and TextLine) holds the same stories for React: keep the same story names, the same order, the same `/** ... */` comments, the same labels and texts, and translate the markup.

Rules:
- `meta` is `const meta: Meta<JglX> = {...}` with title, component, decorators with moduleMetadata, argTypes and parameters, like the pattern. No `args` in meta.
- `Default` has `args` and a `render: (args) => ({ props: ..., template: ... })` with `${argsToTemplate(args)}`. Every other story has `parameters: fixed` and `render: () => ({ props, template })`.
- A template can only use what is in `props`. Every icon used in a template must be in `props`, e.g. `props: { phTrash }`. In the `Default` story that is `props: { ...args, phTrash }`.
- Components come from '@jagel/ui-angular'. Icons come from '@jagel/ui-angular/icons', named `ph` + the name: StarIcon is phStar, PencilSimpleIcon is phPencilSimple, ChatCircleIcon is phChatCircle.
- An icon is `<jgl-icon [icon]="phStar" size="sm" />`. An icon button is `<button jgl-icon-button label="Edit"><jgl-icon [icon]="phPencilSimple" /></button>`. A text field is `<jgl-text-line label="Email" type="email" />`, always self-closing.
- A number input needs brackets: `[badge]="3"`.
- In Angular the field attribute is `autocomplete` (lower case), and a starting value is `value="ACME-2041"`, not defaultValue.
- `class`, not `className`. In the comments write the Angular names: `<jgl-icon>` inputs are the same names as the React props; `autoComplete` becomes `autocomplete`.
- No `style`, no colors, no px values, no inputs that are not in the React file. Import only what you use.

## Files

1. apps/storybook-angular/src/icon.stories.ts: title 'Components/Icon', JglIcon, argTypesOf('angular', 'JglIcon'). Imports array: [JglIcon]. `Default` args: `{ icon: phStar, size: 'md', weight: 'regular' }`, template `<jgl-icon ${argsToTemplate(args)} />`.
2. apps/storybook-angular/src/icon-button.stories.ts: title 'Components/IconButton', JglIconButton, imports array [JglIconButton, JglIcon]. `Default` args: `{ label: 'Edit', size: 'md', color: 'neutral', variant: 'ghost', tooltipPlacement: 'top' }`, template: the button with `${argsToTemplate(args)}` and a phPencilSimple icon inside.
3. apps/storybook-angular/src/text-line.stories.ts: title 'Components/TextLine', JglTextLine, imports array [JglTextLine]. `Default` args: `{ label: 'Full name', helper: '', error: '', type: 'text' }`, template `<jgl-text-line ${argsToTemplate(args)} />`.
