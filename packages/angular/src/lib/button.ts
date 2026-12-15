import { ChangeDetectionStrategy, Component, ElementRef, booleanAttribute, inject, input } from '@angular/core';
import type { JglRole, JglSize } from './types';

export type JglButtonVariant = 'outline' | 'solid' | 'soft' | 'ghost';

/**
 * Button: `<button jgl-button>` or `<a jgl-button>`. Adds `.jgl-btn` from @jagel/ui-css.
 * Same options as the React `Button`. An attribute selector keeps the native element, so forms,
 * focus and `disabled` work as usual.
 */
@Component({
  selector: 'button[jgl-button], a[jgl-button]',
  template: '<ng-content />',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'jgl-btn',
    '[attr.type]': 'isButton ? type() : null',
    '[attr.data-size]': "size() === 'md' ? null : size()",
    '[attr.data-color]': "color() === 'primary' ? null : color()",
    '[attr.data-variant]': "variant() === 'outline' ? null : variant()",
    '[attr.data-block]': "block() ? '' : null",
  },
})
export class JglButton {
  /** Height 30 / 36 / 44px. */
  readonly size = input<JglSize>('md');
  /** Palette role. Use `error` only for destructive actions. */
  readonly color = input<JglRole>('primary');
  /** Visual weight. Use `solid` for at most one action per view. */
  readonly variant = input<JglButtonVariant>('outline');
  /** Stretch to the container width. */
  readonly block = input(false, { transform: booleanAttribute });
  /** The native `type` (buttons only). Defaults to `button`, not the browser's `submit`. */
  readonly type = input<'button' | 'submit' | 'reset'>('button');

  protected readonly isButton = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement.tagName === 'BUTTON';
}
