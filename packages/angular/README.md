# @jagel/ui-angular

Angular standalone components for [Jagel-UI](https://github.com/jagel/ai-design). They render the `.jgl-*` classes from [`@jagel/ui-css`](../css/README.md), with the same names and options as the React components.

## Install

```sh
pnpm add @jagel/ui-angular
```

Angular 22 or later. Load the styles once, in `angular.json` (`"styles": ["@jagel/ui-css"]`) or in your global stylesheet:

```css
@import '@jagel/ui-css';
```

## Use

```ts
import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { JglButton, JglIcon, JglIconButton, JglTextLine } from '@jagel/ui-angular';
import { phPencil, phPlus } from '@jagel/ui-angular/icons';

@Component({
  selector: 'app-root',
  imports: [JglButton, JglIcon, JglIconButton, JglTextLine, ReactiveFormsModule],
  template: `
    <button jgl-button variant="solid"><jgl-icon [icon]="plus" size="sm" />Create</button>
    <button jgl-icon-button label="Edit"><jgl-icon [icon]="pencil" /></button>
    <jgl-text-line label="Email" type="email" helper="We never share it" [formControl]="email" />
  `,
})
export class App {
  plus = phPlus;
  pencil = phPencil;
  email = new FormControl('');
}
```

## Components

| Component | Inputs |
|---|---|
| `button[jgl-button]`, `a[jgl-button]` | `size` (`sm`, `md`, `lg`), `color` (`primary`, `secondary`, `warning`, `error`), `variant` (`outline`, `solid`, `soft`, `ghost`), `block`, `type` (default `button`) |
| `button[jgl-icon-button]` | `label` (required: the tooltip and `aria-label`), `size`, `color` (`neutral` or a role), `variant` (`ghost`, `soft`, `outline`, `solid`), `tooltipPlacement` (`top`, `bottom`), `badge` |
| `<jgl-text-line>` | `label` (required), `helper`, `error` (`true`, or a message that replaces the helper), `type`, `id`, `name`, `autocomplete`, `required`, `disabled`, `[(value)]`. Works with `formControl`, `formControlName` and `ngModel` |
| `<jgl-icon>` | `icon` (from `@jagel/ui-angular/icons`), `size` (`sm` 17, `md` 20, `lg` 23, or px), `weight` (`regular` or `fill`), `label` (makes it an image; otherwise it's hidden from screen readers) |

Buttons are attribute components on the native `<button>` (or `<a>`), so forms, focus and `disabled` work as usual.

## Icons

`@jagel/ui-angular/icons` exports every [Phosphor](https://phosphoricons.com) icon as `ph<Name>` (`phTrash`, `phCaretDown`, …). Only the icons you import are bundled.

## Themes

```ts
import { inject } from '@angular/core';
import { JglThemeService } from '@jagel/ui-angular';

const themes = inject(JglThemeService);
themes.theme(); // 'jagel-dark' (a signal)
themes.setTheme('jagel-light'); // sets data-theme on <html> and stores it
```

Options: `providers: [provideJglTheme({ defaultTheme: 'jagel-light', storageKey: 'my-key' })]` (pass `storageKey: null` to not store it).

## License

MIT
