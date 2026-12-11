# Task: Angular patterns for the AI guide (story #58)

IMPORTANT: when you write a file, put its FULL path from the repository root on the line before the code block, exactly as written here, not just the file name.

Write 4 example files. Each file is ONE complete Angular TypeScript module (`.ts`) with standalone `@Component`s (inline `template`), nothing else. Copy the style of the read-only files `tools/aider/work-p6-02/pattern-angular-signin.ts` (a whole form) and `tools/aider/work-p6-02/pattern-angular-button.ts` (buttons).

Rules (an automatic checker compiles every file with strict templates and reports unused imports):
- Import components only from `@jagel/ui-angular` and icons only from `@jagel/ui-angular/icons` (names like `phPlus`).
- Every Jgl class used in a template must be in that component's `imports` array. Import only what you use.
- For each icon, add `protected readonly phX = phX;` to the class.
- Use ONLY the selectors and inputs listed in the read-only file `tools/aider/work-p6-02/api-angular.md`. Don't invent inputs.
- An icon is `<jgl-icon [icon]="phX" />` (inside a text button: `size="sm"`). An icon-only button is `<button jgl-icon-button label="...">` with one `<jgl-icon>` inside.
- At most ONE `variant="solid"` button per component. Events use `output()`, inputs use `input()`.
- Layout only with `class="jgl-stack"` (column) or `class="jgl-cluster"` (row) and `data-gap="2"`, `"3"` or `"6"`. Text classes: `jgl-title`, `jgl-body`, `jgl-small`, `jgl-muted`.
- No `style` attributes, no colors, no px values, no other CSS classes.
- First line of each file: a `//` comment with one sentence saying what the pattern is.

## Files

1. tools/aider/work-p6-02/out/angular-pattern-toolbar.ts
   Selector 'app-projects-toolbar', class ProjectsToolbarComponent, imports [JglButton, JglIcon, JglIconButton, JglTextLine]. `readonly query = model('');` (model from '@angular/core'), outputs `refresh` and `create`. Template: a `<div class="jgl-cluster" data-gap="3">` with:
   - `<jgl-text-line label="Search projects" type="search" [(value)]="query" />`
   - `<button jgl-icon-button label="Refresh" (click)="refresh.emit()">` with phArrowClockwise
   - `<button jgl-icon-button label="Filter">` with phFunnel
   - `<button jgl-button variant="solid" (click)="create.emit()">` with `<jgl-icon [icon]="phPlus" size="sm" />` and the text "New project"

2. tools/aider/work-p6-02/out/angular-pattern-password-form.ts
   Selector 'app-change-password-form', class ChangePasswordFormComponent, imports [ReactiveFormsModule, JglButton, JglTextLine]. Copy the structure of the sign-in form:
   - `readonly currentPasswordError = input<string | false>(false);`, outputs `cancel` (`output()`) and `changePassword` (`output<{ current: string; next: string }>()`)
   - `protected readonly form = inject(NonNullableFormBuilder).group({ current: ['', Validators.required], next: ['', [Validators.required, Validators.minLength(12)]], confirm: ['', Validators.required] });`
   - `protected nextError(): string | false`: returns 'Use at least 12 characters' when `this.form.controls.next.touched && this.form.controls.next.invalid`, else false
   - `protected confirmError(): string | false`: returns "The passwords don't match" when `this.form.controls.confirm.touched && this.form.controls.confirm.value !== this.form.controls.next.value`, else false
   - `protected submit(): void`: `this.form.markAllAsTouched();` then, when the form is valid and confirm equals next, `this.changePassword.emit({ current, next })` with the values from `this.form.getRawValue()`
   - Template: `<form class="jgl-stack" data-gap="6" [formGroup]="form" (ngSubmit)="submit()" novalidate>` with `<h2 class="jgl-title">Change password</h2>`; `<jgl-text-line label="Current password" type="password" autocomplete="current-password" formControlName="current" [error]="currentPasswordError()" />`; label "New password", type password, autocomplete "new-password", helper "At least 12 characters", formControlName "next", `[error]="nextError()"`; label "Repeat new password", type password, autocomplete "new-password", formControlName "confirm", `[error]="confirmError()"`; then a `<div class="jgl-cluster" data-gap="3">` with `<button jgl-button variant="ghost" (click)="cancel.emit()">Cancel</button>` and `<button jgl-button type="submit" variant="solid">Change password</button>`.

3. tools/aider/work-p6-02/out/angular-pattern-dialog.ts
   Two components, both with imports [JglButton]:
   - Selector 'app-delete-project-confirm', class DeleteProjectConfirmComponent: `readonly name = input.required<string>();`, `readonly tasks = input(0);`, outputs `cancel` and `confirm`. Template: a `<div class="jgl-stack" data-gap="6">` with a `<div class="jgl-stack" data-gap="2">` holding `<h2 class="jgl-title">Delete “{{ name() }}”?</h2>` and `<p class="jgl-body jgl-muted">This deletes the project and its {{ tasks() }} tasks. You can't undo it.</p>`, then a `<div class="jgl-cluster" data-gap="3">` with `<button jgl-button variant="ghost" (click)="cancel.emit()">Cancel</button>` and `<button jgl-button color="error" variant="solid" (click)="confirm.emit()">Delete project</button>`.
   - Selector 'app-unsaved-changes-footer', class UnsavedChangesFooterComponent: outputs `discard`, `keepEditing`, `save`. Template: a `<div class="jgl-cluster" data-gap="3">` with `<button jgl-button variant="ghost" color="error" (click)="discard.emit()">Discard</button>`, `<button jgl-button (click)="keepEditing.emit()">Keep editing</button>` and `<button jgl-button variant="solid" (click)="save.emit()">Save changes</button>`.

4. tools/aider/work-p6-02/out/angular-pattern-theme-setting.ts
   Selector 'app-appearance-setting', class AppearanceSettingComponent, imports [JglButton]. `const LABELS: Record<Theme, string> = { 'jagel-dark': 'Dark', 'jagel-light': 'Light' };` above the component (Theme type from '@jagel/ui-angular'). Class: `protected readonly themes = inject(JglThemeService);` and `protected readonly labels = LABELS;`. Template: a `<section class="jgl-stack" data-gap="3">` with `<h2 class="jgl-title">Appearance</h2>`, `<p class="jgl-small jgl-muted">Applies to this browser.</p>` and a `<div class="jgl-cluster" data-gap="2">` containing `@for (t of themes.themes; track t) { <button jgl-button [variant]="t === themes.theme() ? 'soft' : 'outline'" [attr.aria-pressed]="t === themes.theme()" (click)="themes.setTheme(t)">{{ labels[t] }}</button> }`.
