import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import type { JglIconData } from '@jagel/ui-angular/icons';
import type { JglSize } from './types';

/** Icon sizes in px, from the IconButton sizes on the Jagel page (docs/icons.md). */
export const JGL_ICON_SIZES: Record<JglSize, number> = { sm: 17, md: 20, lg: 23 };

/**
 * A Phosphor icon with the Jagel defaults: `<jgl-icon [icon]="phTrash" />`.
 * Import icons from `@jagel/ui-angular/icons`; only the ones you import are bundled.
 * Decorative (aria-hidden) unless `label` is set. Takes the text color.
 */
@Component({
  selector: 'jgl-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'jgl-icon',
    style: 'display: inline-flex; flex: none',
    '[attr.role]': "label() ? 'img' : null",
    '[attr.aria-label]': 'label() || null',
    '[attr.aria-hidden]': "label() ? null : 'true'",
  },
  template: `<svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 256 256"
    fill="currentColor"
    focusable="false"
    aria-hidden="true"
    [attr.width]="px()"
    [attr.height]="px()"
  >
    @for (d of paths(); track $index) {
      <path [attr.d]="d" />
    }
  </svg>`,
})
export class JglIcon {
  /** An icon from `@jagel/ui-angular/icons`, e.g. `phTrash`. */
  readonly icon = input.required<JglIconData>();
  /** `sm` 17, `md` 20, `lg` 23, or a number of px. */
  readonly size = input<JglSize | number>('md');
  /** `regular` (matches the design's outline icons) or `fill` (selected states). */
  readonly weight = input<'regular' | 'fill'>('regular');
  /** Makes the icon meaningful (`role="img"` + `aria-label`). */
  readonly label = input<string>();

  protected readonly px = computed(() => {
    const s = this.size();
    return typeof s === 'number' ? s : JGL_ICON_SIZES[s];
  });
  protected readonly paths = computed(() => this.icon()[this.weight()]);
}
