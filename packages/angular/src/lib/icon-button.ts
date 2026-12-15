import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { JglRole, JglSize } from './types';

export type JglIconButtonVariant = 'ghost' | 'soft' | 'outline' | 'solid';

/**
 * Icon Button: `<button jgl-icon-button>` adds `.jgl-icon-btn` from @jagel/ui-css.
 * Same options as the React IconButton.
 * Example markup: `<button jgl-icon-button label="Edit"><jgl-icon [icon]="phPencil" /></button>`
 *
 * Written by qwen3-coder:30b (#35), reviewed by Claude.
 */
@Component({
  selector: 'button[jgl-icon-button]',
  template: '<ng-content />',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'jgl-icon-btn',
    '[attr.type]': 'type()',
    '[attr.aria-label]': 'label()',
    '[attr.data-tooltip]': 'label()',
    '[attr.data-size]': "size() === 'md' ? null : size()",
    '[attr.data-color]': "color() === 'neutral' ? null : color()",
    '[attr.data-variant]': "variant() === 'ghost' ? null : variant()",
    '[attr.data-tooltip-placement]': "tooltipPlacement() === 'top' ? null : tooltipPlacement()",
    '[attr.data-badge]': 'badge() ?? null',
  },
})
export class JglIconButton {
  /** The action name. Set as both aria-label and data-tooltip. */
  readonly label = input.required<string>();
  /** Diameter 30 / 36 / 44px. Default `md`. Match neighbouring Buttons. */
  readonly size = input<JglSize>('md');
  /** Palette role or 'neutral'. Default `neutral`. */
  readonly color = input<'neutral' | JglRole>('neutral');
  /** Visual weight. Default `ghost`. */
  readonly variant = input<JglIconButtonVariant>('ghost');
  /** Tooltip placement. Default `top`. */
  readonly tooltipPlacement = input<'top' | 'bottom'>('top');
  /** A count in the top-right corner. Hidden when 0. */
  readonly badge = input<number | undefined>(undefined);
  /** The native `type` (buttons only). Defaults to `button`, not the browser's `submit`. */
  readonly type = input<'button' | 'submit' | 'reset'>('button');
}
