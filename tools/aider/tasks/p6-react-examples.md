# Task: React examples for the AI guide (story #58)

IMPORTANT: when you write a file, put its FULL path from the repository root on the line before the code block, exactly as written here, not just the file name.

Write 7 small example files. Each file is ONE complete TypeScript React module (`.tsx`): its own imports, one or two exported function components, nothing else. Copy the style of the read-only file `tools/aider/work-p6-02/pattern-react-button.tsx` exactly (it holds 4 finished examples separated by `// ===== Example N =====` lines; your files have no such separator lines).

Rules (an automatic checker enforces them):
- Import components only from `@jagel/ui-react`, and icons only from `@phosphor-icons/react` using the names that end in `Icon` (for example `TrashIcon`).
- Use ONLY the props listed in the read-only file `tools/aider/work-p6-02/api-react.md`. Don't invent props.
- An icon inside a component is always `<Icon icon={SomethingIcon} />`, never the Phosphor component directly.
- Layout only with `className="jgl-stack"` (column) or `className="jgl-cluster"` (row) and `data-gap="2"`, `"3"` or `"6"`. Text classes: `jgl-body`, `jgl-small`, `jgl-muted`.
- No `style` props, no colors, no px values, no other CSS classes.
- For `error` on TextLine, pass a string or `false` (never `undefined`).
- First line of each file: a `//` comment with one sentence saying what the example shows.

## Files

1. tools/aider/work-p6-02/out/react-icon-1.tsx
   `export function SaveStatus({ saving }: { saving: boolean })`: a `<span className="jgl-cluster" data-gap="2">` with `<Icon icon={saving ? CircleNotchIcon : CheckCircleIcon} size="sm" />` and the text `{saving ? 'Saving…' : 'All changes saved'}`. The icon is decorative (no label) because the text says the same.

2. tools/aider/work-p6-02/out/react-icon-2.tsx
   `export function IconOptions({ starred }: { starred: boolean })`: a `<div className="jgl-cluster" data-gap="3">` with: `<Icon icon={StarIcon} size="sm" />`, `<Icon icon={StarIcon} />`, `<Icon icon={StarIcon} size="lg" />`, then `<Icon icon={StarIcon} weight={starred ? 'fill' : 'regular'} label={starred ? 'Starred' : 'Not starred'} />` (a standalone icon that means something gets a label).

3. tools/aider/work-p6-02/out/react-icon-button-1.tsx
   `export function RowActions({ onEdit, onDuplicate, onDelete }: { onEdit: () => void; onDuplicate: () => void; onDelete: () => void })`: a `<div className="jgl-cluster" data-gap="2">` with three IconButtons, each with an `onClick` and one Icon child:
   - label "Edit", PencilSimpleIcon
   - label "Duplicate", CopyIcon
   - label "Delete", color "error", TrashIcon

4. tools/aider/work-p6-02/out/react-icon-button-2.tsx
   `export function HeaderActions({ unread, onAdd }: { unread: number; onAdd: () => void })`: a `<div className="jgl-cluster" data-gap="2">` with:
   - IconButton label "Notifications", badge={unread}, tooltipPlacement "bottom", BellIcon
   - IconButton label "Settings", variant "outline", GearIcon
   - IconButton label "Add item", variant "solid", onClick={onAdd}, PlusIcon

5. tools/aider/work-p6-02/out/react-text-line-1.tsx
   `export function ContactFields()`: a `<div className="jgl-stack" data-gap="6">` with four uncontrolled TextLines:
   - label "Full name", name "name", autoComplete "name", required
   - label "Email", type "email", name "email", autoComplete "email", helper "We only use it to send receipts."
   - label "Phone", type "tel", name "phone", autoComplete "tel"
   - label "Account ID", defaultValue "ACME-2041", disabled

6. tools/aider/work-p6-02/out/react-text-line-2.tsx
   `export function UsernameField()`: controlled with `useState` (import from 'react'): `value` (string) and `touched` (boolean). One TextLine: label "Username", value, `onChange={(e) => setValue(e.target.value)}`, `onBlur={() => setTouched(true)}`, helper "3 to 20 letters or numbers", and `error={touched && !/^[a-z0-9]{3,20}$/i.test(value) ? 'Use 3 to 20 letters or numbers' : false}`. The error only shows after the field loses focus.

7. tools/aider/work-p6-02/out/react-theme-1.tsx
   `export function ThemeToggle()`: `const { theme, setTheme } = useTheme();` then `const dark = theme === 'jagel-dark';` and one IconButton: label `{dark ? 'Switch to light theme' : 'Switch to dark theme'}`, `onClick={() => setTheme(dark ? 'jagel-light' : 'jagel-dark')}`, child `<Icon icon={dark ? SunIcon : MoonIcon} />`. Add a one-line comment above the function: it must be rendered inside `<ThemeProvider>`.
