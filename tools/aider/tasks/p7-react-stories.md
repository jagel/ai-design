# Task: React stories for Icon, IconButton and TextLine (story #41)

IMPORTANT: when you write a file, put its FULL path from the repository root on the line before the code block, exactly as written here, not just the file name.

Write 3 Storybook story files. Copy the structure of the read-only file `apps/storybook-react/src/Button.stories.tsx` exactly: the same imports from '@jagel/storybook-config/api', a `meta` with title, component, argTypes and parameters, `satisfies Meta<typeof X>`, `type Story`, then one exported story per item below.

Rules:
- The `Default` story has `args` and NO `render` and NO `parameters`, so its controls work. Every other story has `parameters: fixed` and `render: () => (...)` and NO args. EXCEPTION: in IconButton.stories.tsx and TextLine.stories.tsx the component has required props, so `meta` also gets `args` (given below).
- The `/** ... */` comment above each story is shown to users. Use the text given below.
- Components come from '@jagel/ui-react'. Icons come from '@phosphor-icons/react' with names ending in `Icon`, and are always passed to the Icon component: `<Icon icon={TrashIcon} />`. Never write `<TrashIcon />`.
- Use ONLY the props named below. No `style`, no colors, no px values. Layout only with `<div className="jgl-cluster" data-gap="3">` (a row) or `<div className="jgl-stack" data-gap="6">` (a column).
- Import only what you use.

## File 1: apps/storybook-react/src/Icon.stories.tsx

title 'Components/Icon', component Icon. `meta` has `args: { icon: StarIcon }`.

- Default: `args: { icon: StarIcon, size: 'md', weight: 'regular' }`. Comment: A Phosphor icon with the Jagel defaults: 20px, regular weight, and the color of the text around it.
- Sizes: a row with StarIcon in size="sm", no size, size="lg". Comment: `sm` / `md` / `lg` are 17, 20 and 23px, and match the control sizes.
- Weights: a row with StarIcon without weight, then StarIcon with weight="fill". Comment: `regular` is the default. Use `fill` only for a selected state, such as a starred item.
- Decorative: a `<span className="jgl-cluster" data-gap="2">` with `<Icon icon={CheckCircleIcon} size="sm" />` and the text All changes saved. Comment: Next to text that says the same thing, an icon is decorative: no `label`, and screen readers skip it.
- Labelled: `<Icon icon={StarIcon} weight="fill" label="Starred" />`. Comment: An icon that stands alone and means something needs a `label`. Screen readers then announce it as an image.

## File 2: apps/storybook-react/src/IconButton.stories.tsx

title 'Components/IconButton', component IconButton. `meta` has `args: { label: 'Edit', children: <Icon icon={PencilSimpleIcon} /> }`.

- Default: `args: { label: 'Edit', size: 'md', color: 'neutral', variant: 'ghost', tooltipPlacement: 'top' }`. Comment: One icon and no text. The `label` is required: it's the accessible name and the tooltip.
- Variants: a row of 4: label "Edit" (no variant, PencilSimpleIcon), label "Settings" variant="outline" (GearIcon), label "Filter" variant="soft" (FunnelIcon), label "Add item" variant="solid" (PlusIcon). Comment: `ghost` is the default. Use `solid` for at most one action in the view.
- Sizes: a row of 3 with PencilSimpleIcon: label "Edit, small" size="sm" with `<Icon icon={PencilSimpleIcon} size="sm" />`; label "Edit, medium" with no size; label "Edit, large" size="lg" with `<Icon icon={PencilSimpleIcon} size="lg" />`. Comment: Sizes match the Button next to it. Give the icon the same size as the button.
- Colors: a row of 5, all variant="outline": label "Edit" (no color, PencilSimpleIcon), label "Star" color="primary" (StarIcon), label "Share" color="secondary" (ShareNetworkIcon), label "Archive" color="warning" (ArchiveIcon), label "Delete" color="error" (TrashIcon). Comment: `neutral` is the default and fits most toolbars. Use `error` only for actions that delete or can't be undone.
- Badge: a row of 2: label "Notifications" badge={3} (BellIcon), label "Messages" badge={0} (ChatCircleIcon). Comment: A count in the corner. It's hidden at 0, so you can always pass the number.
- TooltipPlacement: a row of 2: label "Tooltip above" (InfoIcon), label "Tooltip below" tooltipPlacement="bottom" (InfoIcon). Comment: The tooltip shows above the button on hover and focus. Use `bottom` for buttons at the top of the page.
- Disabled: label "Delete" color="error" disabled (TrashIcon). Comment: The native `disabled` attribute.

## File 3: apps/storybook-react/src/TextLine.stories.tsx

title 'Components/TextLine', component TextLine. `meta` has `args: { label: 'Full name' }`.

- Default: `args: { label: 'Full name', helper: '', error: '', type: 'text' }`. Comment: A text field with a floating label. The label moves up when the field has focus or a value.
- WithHelper: `<TextLine label="Email" type="email" helper="We only use it to send receipts." />`. Comment: Use `helper` to explain the field before anything goes wrong.
- Error: export it as `WithError` with the comment: A string in `error` replaces the helper. Show it after the user leaves the field or submits, never on the first keystroke. Render: `<TextLine label="Username" defaultValue="a" helper="3 to 20 letters or numbers" error="Use 3 to 20 letters or numbers" />`.
- Types: a `jgl-stack` column with gap 6 and 4 fields: label "Email" type="email" autoComplete="email"; label "Password" type="password" autoComplete="current-password"; label "Search" type="search"; label "Phone" type="tel" autoComplete="tel". Comment: Use the right `type` and `autoComplete`, so browsers, phones and password managers can help.
- Disabled: `<TextLine label="Account ID" defaultValue="ACME-2041" disabled />`. Comment: The native `disabled` attribute, for a value the user can't change here.
