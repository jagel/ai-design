# Task: React patterns for the AI guide (story #58)

IMPORTANT: when you write a file, put its FULL path from the repository root on the line before the code block, exactly as written here, not just the file name.

Write 4 example files. Each file is ONE complete TypeScript React module (`.tsx`): its own imports, exported function components, nothing else. Copy the style of the read-only files `tools/aider/work-p6-02/pattern-react-signin.tsx` (a whole form) and `tools/aider/work-p6-02/pattern-react-button.tsx` (buttons).

Rules (an automatic checker enforces them):
- Import components only from `@jagel/ui-react` (`Button`, `IconButton`, `Icon`, `TextLine`, `useTheme`, type `Theme`), and icons only from `@phosphor-icons/react` using the names that end in `Icon`.
- Use ONLY the props listed in the read-only file `tools/aider/work-p6-02/api-react.md`. Don't invent props.
- An icon is always `<Icon icon={SomethingIcon} />` (inside a Button: `size="sm"`), never the Phosphor component directly.
- At most ONE `variant="solid"` Button per component.
- Layout only with `className="jgl-stack"` (column) or `className="jgl-cluster"` (row) and `data-gap="2"`, `"3"` or `"6"`. Text classes: `jgl-title`, `jgl-body`, `jgl-small`, `jgl-muted`.
- No `style` props, no colors, no px values, no other CSS classes.
- For `error` on TextLine, pass a string or `false` (never `undefined`).
- First line of each file: a `//` comment with one sentence saying what the pattern is.

## Files

1. tools/aider/work-p6-02/out/react-pattern-toolbar.tsx
   `export function ProjectsToolbar({ query, onQueryChange, onRefresh, onNew }: { query: string; onQueryChange: (query: string) => void; onRefresh: () => void; onNew: () => void })`: a `<div className="jgl-cluster" data-gap="3">` with:
   - `<TextLine label="Search projects" type="search" value={query} onChange={(e) => onQueryChange(e.target.value)} />`
   - IconButton label "Refresh", onClick onRefresh, ArrowClockwiseIcon
   - IconButton label "Filter", FunnelIcon
   - `<Button variant="solid" onClick={onNew}>` with `<Icon icon={PlusIcon} size="sm" />` and the text "New project"

2. tools/aider/work-p6-02/out/react-pattern-password-form.tsx
   `export function ChangePasswordForm({ currentPasswordError, onCancel, onSubmit }: { currentPasswordError: string | false; onCancel: () => void; onSubmit: (current: string, next: string) => void })`. Copy the structure of the sign-in form:
   - state with useState: `current`, `next`, `confirm` (strings) and `touched` (`useState<Record<string, boolean>>({})`); a helper `const touch = (field: string) => setTouched((t) => ({ ...t, [field]: true }));`
   - errors, shown only for touched fields:
     - `nextError`: if `touched.next && next.length < 12` then 'Use at least 12 characters', else false
     - `confirmError`: if `touched.confirm && confirm !== next` then "The passwords don't match", else false
   - `submit(event: FormEvent<HTMLFormElement>)`: preventDefault, mark all three fields touched, and call onSubmit(current, next) only when `next.length >= 12 && confirm === next`
   - JSX: `<form className="jgl-stack" data-gap="6" onSubmit={submit} noValidate>` with: `<h2 className="jgl-title">Change password</h2>`; TextLine label "Current password", type "password", autoComplete "current-password", value/onChange, `error={currentPasswordError}`; TextLine label "New password", type "password", autoComplete "new-password", helper "At least 12 characters", value/onChange, onBlur touch('next'), error nextError; TextLine label "Repeat new password", type "password", autoComplete "new-password", value/onChange, onBlur touch('confirm'), error confirmError; then a `<div className="jgl-cluster" data-gap="3">` with `<Button variant="ghost" onClick={onCancel}>Cancel</Button>` and `<Button type="submit" variant="solid">Change password</Button>`.

3. tools/aider/work-p6-02/out/react-pattern-dialog.tsx
   Two components:
   - `export function DeleteProjectConfirm({ name, tasks, onCancel, onDelete }: { name: string; tasks: number; onCancel: () => void; onDelete: () => void })`: a `<div className="jgl-stack" data-gap="6">` with a `<div className="jgl-stack" data-gap="2">` holding `<h2 className="jgl-title">Delete “{name}”?</h2>` and `<p className="jgl-body jgl-muted">This deletes the project and its {tasks} tasks. You can't undo it.</p>`, then a `<div className="jgl-cluster" data-gap="3">` with `<Button variant="ghost" onClick={onCancel}>Cancel</Button>` and `<Button color="error" variant="solid" onClick={onDelete}>Delete project</Button>`.
   - `export function UnsavedChangesFooter({ onDiscard, onKeepEditing, onSave }: { onDiscard: () => void; onKeepEditing: () => void; onSave: () => void })`: a `<div className="jgl-cluster" data-gap="3">` with `<Button variant="ghost" color="error" onClick={onDiscard}>Discard</Button>`, `<Button onClick={onKeepEditing}>Keep editing</Button>` and `<Button variant="solid" onClick={onSave}>Save changes</Button>`.

4. tools/aider/work-p6-02/out/react-pattern-theme-setting.tsx
   `const LABELS: Record<Theme, string> = { 'jagel-dark': 'Dark', 'jagel-light': 'Light' };` and `export function AppearanceSetting()`: `const { theme, setTheme, themes } = useTheme();` then a `<section className="jgl-stack" data-gap="3">` with `<h2 className="jgl-title">Appearance</h2>`, `<p className="jgl-small jgl-muted">Applies to this browser.</p>` and a `<div className="jgl-cluster" data-gap="2">` that maps `themes` to `<Button key={t} variant={t === theme ? 'soft' : 'outline'} aria-pressed={t === theme} onClick={() => setTheme(t)}>{LABELS[t]}</Button>`. A one-line comment above the function: it must be rendered inside `<ThemeProvider>`.
