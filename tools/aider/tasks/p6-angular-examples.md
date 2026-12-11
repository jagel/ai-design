# Task: Angular examples for the AI guide (story #58)

IMPORTANT: when you write a file, put its FULL path from the repository root on the line before the code block, exactly as written here, not just the file name.

Write 7 small example files. Each file is ONE complete Angular TypeScript module (`.ts`) with one standalone `@Component` (inline `template`), nothing else. Copy the style of the read-only file `tools/aider/work-p6-02/pattern-angular-button.ts` exactly (it holds 4 finished examples separated by `// ===== Example N =====` lines; your files have no such separator lines).

Rules (an automatic checker compiles every file with strict templates):
- Import components only from `@jagel/ui-angular`, and icons only from `@jagel/ui-angular/icons` (names like `phTrash`, `phPencilSimple`).
- Every Jgl class used in the template must be in the component's `imports` array.
- A template can only use class members: for each icon, add `protected readonly phX = phX;` to the class.
- Use ONLY the selectors and inputs listed in the read-only file `tools/aider/work-p6-02/api-angular.md`. Don't invent inputs.
- An icon is always `<jgl-icon [icon]="phX" />`. An icon-only button is `<button jgl-icon-button label="...">` with one `<jgl-icon>` inside.
- Events from the component use `output()` (import from '@angular/core'); inputs use `input()`.
- Layout only with `class="jgl-stack"` (column) or `class="jgl-cluster"` (row) and `data-gap="2"`, `"3"` or `"6"`. Text classes: `jgl-body`, `jgl-small`, `jgl-muted`.
- No `style` attributes, no colors, no px values, no other CSS classes.
- First line of each file: a `//` comment with one sentence saying what the example shows.

## Files

1. tools/aider/work-p6-02/out/angular-icon-1.ts
   Selector 'app-save-status', class SaveStatusComponent, imports [JglIcon]. `readonly saving = input(false);` Template: a `<span class="jgl-cluster" data-gap="2">` with `<jgl-icon [icon]="saving() ? phCircleNotch : phCheckCircle" size="sm" />` and `{{ saving() ? 'Saving…' : 'All changes saved' }}`. The icon is decorative (no label) because the text says the same.

2. tools/aider/work-p6-02/out/angular-icon-2.ts
   Selector 'app-icon-options', class IconOptionsComponent, imports [JglIcon]. `readonly starred = input(false);` Template: a `<div class="jgl-cluster" data-gap="3">` with `<jgl-icon [icon]="phStar" size="sm" />`, `<jgl-icon [icon]="phStar" />`, `<jgl-icon [icon]="phStar" size="lg" />`, then `<jgl-icon [icon]="phStar" [weight]="starred() ? 'fill' : 'regular'" [label]="starred() ? 'Starred' : 'Not starred'" />`.

3. tools/aider/work-p6-02/out/angular-icon-button-1.ts
   Selector 'app-row-actions', class RowActionsComponent, imports [JglIconButton, JglIcon]. Outputs `edit`, `duplicate`, `remove` (each `output()`). Template: a `<div class="jgl-cluster" data-gap="2">` with three buttons:
   - `<button jgl-icon-button label="Edit" (click)="edit.emit()"><jgl-icon [icon]="phPencilSimple" /></button>`
   - label "Duplicate", (click) duplicate.emit(), phCopy
   - label "Delete", color="error", (click) remove.emit(), phTrash

4. tools/aider/work-p6-02/out/angular-icon-button-2.ts
   Selector 'app-header-actions', class HeaderActionsComponent, imports [JglIconButton, JglIcon]. `readonly unread = input(0);` and output `add`. Template: a `<div class="jgl-cluster" data-gap="2">` with:
   - `<button jgl-icon-button label="Notifications" [badge]="unread()" tooltipPlacement="bottom">` with phBell
   - label "Settings", variant="outline", phGear
   - label "Add item", variant="solid", (click)="add.emit()", phPlus

5. tools/aider/work-p6-02/out/angular-text-line-1.ts
   Selector 'app-contact-fields', class ContactFieldsComponent, imports [JglTextLine]. Template: a `<div class="jgl-stack" data-gap="6">` with four fields:
   - `<jgl-text-line label="Full name" name="name" autocomplete="name" required />`
   - label "Email", type="email", name="email", autocomplete="email", helper="We only use it to send receipts."
   - label "Phone", type="tel", name="phone", autocomplete="tel"
   - label "Account ID", value="ACME-2041", disabled

6. tools/aider/work-p6-02/out/angular-text-line-2.ts
   Selector 'app-username-field', class UsernameFieldComponent, imports [ReactiveFormsModule, JglTextLine] (ReactiveFormsModule, FormControl and Validators from '@angular/forms'). Class: `protected readonly username = new FormControl('', { nonNullable: true, validators: [Validators.pattern(/^[a-z0-9]{3,20}$/i)] });` Template: `<jgl-text-line label="Username" [formControl]="username" helper="3 to 20 letters or numbers" [error]="username.touched && username.invalid ? 'Use 3 to 20 letters or numbers' : false" />`. The error only shows after the field loses focus (touched).

7. tools/aider/work-p6-02/out/angular-theme-1.ts
   Selector 'app-theme-toggle', class ThemeToggleComponent, imports [JglIconButton, JglIcon]. Class: `private readonly themes = inject(JglThemeService);` (inject and computed from '@angular/core', JglThemeService from '@jagel/ui-angular'), `protected readonly dark = computed(() => this.themes.theme() === 'jagel-dark');`, a method `protected toggle(): void { this.themes.setTheme(this.dark() ? 'jagel-light' : 'jagel-dark'); }`, and the icons phSun and phMoon. Template: `<button jgl-icon-button [label]="dark() ? 'Switch to light theme' : 'Switch to dark theme'" (click)="toggle()"><jgl-icon [icon]="dark() ? phSun : phMoon" /></button>`.
