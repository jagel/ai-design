# Task: Angular icon button and its test (story #35)

IMPORTANT: when you write a file, put its FULL path from the repository root on the line before the code block, exactly as written here, not just the file name.

Create two files by copying packages/angular/src/lib/button.ts and packages/angular/src/lib/button.spec.ts as closely as possible (same imports, @Component with an attribute selector, host bindings, signal inputs, OnPush, same test structure with a Host component, a setup() function and expectNoAxeViolations). The options are the same as the React IconButton in packages/react/src/components/IconButton.tsx.

1. packages/angular/src/lib/icon-button.ts
2. packages/angular/src/lib/icon-button.spec.ts

## icon-button.ts

Export class `JglIconButton` and type `JglIconButtonVariant = 'ghost' | 'soft' | 'outline' | 'solid'`.

- selector: 'button[jgl-icon-button]'
- template: '<ng-content />'
- host:
  - class: 'jgl-icon-btn'
  - '[attr.type]': 'type()'
  - '[attr.aria-label]': 'label()'
  - '[attr.data-tooltip]': 'label()'
  - '[attr.data-size]': "size() === 'md' ? null : size()"
  - '[attr.data-color]': "color() === 'neutral' ? null : color()"
  - '[attr.data-variant]': "variant() === 'ghost' ? null : variant()"
  - '[attr.data-tooltip-placement]': "tooltipPlacement() === 'top' ? null : tooltipPlacement()"
  - '[attr.data-badge]': 'badge() ?? null'
- inputs (with a JSDoc comment each, like button.ts):
  - label = input.required<string>()  (the action name: tooltip and aria-label)
  - size = input<JglSize>('md')
  - color = input<'neutral' | JglRole>('neutral')
  - variant = input<JglIconButtonVariant>('ghost')
  - tooltipPlacement = input<'top' | 'bottom'>('top')
  - badge = input<number | undefined>(undefined)  (a count; the CSS hides 0)
  - type = input<'button' | 'submit' | 'reset'>('button')
- No ElementRef is needed (it is only used on <button>).
- Class JSDoc: the markup `<button jgl-icon-button label="Edit"><jgl-icon [icon]="phPencil" /></button>`, that it adds .jgl-icon-btn from @jagel/ui-css, and that it has the same options as the React IconButton.

## icon-button.spec.ts

Host template:

    <button jgl-icon-button [label]="label()" [size]="size()" [color]="color()" [variant]="variant()" [tooltipPlacement]="placement()" [badge]="badge()" (click)="clicks = clicks + 1">
      <jgl-icon [icon]="pencil" />
    </button>

Host imports [JglIconButton, JglIcon] (JglIcon from './icon'), has `pencil = phPencil` (import { phPencil } from '@jagel/ui-angular/icons'), signals label ('Edit'), size ('md' as JglSize), color ('neutral' as 'neutral' | JglRole), variant ('ghost' as JglIconButtonVariant), placement ('top' as 'top' | 'bottom'), badge (undefined as number | undefined), and clicks = 0.

Tests in describe('JglIconButton'):
- adds jgl-icon-btn, type=button, aria-label and data-tooltip from the label, and no data-size, data-color, data-variant, data-tooltip-placement or data-badge
- maps size 'lg', color 'error', variant 'soft', placement 'bottom' and badge 3 to data attributes (dataset toMatchObject { size: 'lg', color: 'error', variant: 'soft', tooltipPlacement: 'bottom', badge: '3' }), and badge 0 gives data-badge "0"
- updates aria-label and data-tooltip when the label changes
- handles clicks
- has no axe violations
