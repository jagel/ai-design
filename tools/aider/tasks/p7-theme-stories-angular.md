# Task: theme stories for Angular (story #41)

IMPORTANT: when you write a file, put its FULL path from the repository root on the line before the code block, exactly as written here, not just the file name.

Write 1 story file that shows how an app changes the theme. Copy the style of the read-only pattern file.

The file has two stories with these comments:
- `Toggle`: A switch for the header. Its label says what it will do, so it names the other theme.
- `AllThemes`: A setting with every theme as a button. The list comes from the theme API, so a new theme shows up without changing this code.

Both stories have `parameters: fixed`. No `style`, no colors, no px values. Import only what you use.

## File: apps/storybook-angular/src/theme.stories.ts

- Two standalone components in the file, with `inject(JglThemeService)`:
  - `ThemeToggleComponent`, selector 'app-theme-toggle', imports [JglIconButton, JglIcon]. `private readonly themes = inject(JglThemeService); protected readonly dark = computed(() => this.themes.theme() === 'jagel-dark'); protected readonly phSun = phSun; protected readonly phMoon = phMoon; protected toggle(): void { this.themes.setTheme(this.dark() ? 'jagel-light' : 'jagel-dark'); }`. Template: `<button jgl-icon-button [label]="dark() ? 'Switch to light theme' : 'Switch to dark theme'" (click)="toggle()"><jgl-icon [icon]="dark() ? phSun : phMoon" /></button>`.
  - `AppearanceSettingComponent`, selector 'app-appearance-setting', imports [JglButton]. `protected readonly themes = inject(JglThemeService); protected readonly labels = LABELS;`. Template: a `<div class="jgl-cluster" data-gap="2">` with `@for (t of themes.themes; track t) { <button jgl-button [variant]="t === themes.theme() ? 'soft' : 'outline'" [attr.aria-pressed]="t === themes.theme()" (click)="themes.setTheme(t)">{{ labels[t] }}</button> }`. Above the components: `const LABELS: Record<Theme, string> = { 'jagel-dark': 'Dark', 'jagel-light': 'Light' };` (type Theme from '@jagel/ui-angular').
- meta: `const meta: Meta = {...}` with title 'Components/Theme', decorators [withThemeService, moduleMetadata({ imports: [ThemeToggleComponent, AppearanceSettingComponent] })], argTypes: argTypesOf('angular', 'JglThemeOptions'), parameters: docsOf('angular', 'JglThemeService'). No `component`. `withThemeService` comes from '../.storybook/with-theme-service'.
- Toggle: template `<app-theme-toggle />`. AllThemes: template `<app-appearance-setting />`.
- Component, computed, inject come from '@angular/core'; phSun and phMoon from '@jagel/ui-angular/icons'.
