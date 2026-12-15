import type { Icon as PhosphorIcon, IconWeight } from '@phosphor-icons/react';
import type { Size } from '../types';

/** Icon sizes in px, from the IconButton sizes on the Jagel page (docs/icons.md). */
export const ICON_SIZES: Record<Size, number> = { sm: 17, md: 20, lg: 23 };

export interface IconProps {
  /** A Phosphor icon component, e.g. `import { TrashIcon } from '@phosphor-icons/react'`. */
  icon: PhosphorIcon;
  /** `sm` 17, `md` 20 (default), `lg` 23, or a number of px. */
  size?: Size | number | undefined;
  /** Default `regular`, which matches the design's outline icons. */
  weight?: IconWeight | undefined;
  /** Makes the icon meaningful (`role="img"` + `aria-label`). Without it the icon is decorative. */
  label?: string | undefined;
  className?: string | undefined;
}

/** A Phosphor icon with the Jagel defaults. Takes the text color (`currentColor`). */
export function Icon({ icon: Component, size = 'md', weight = 'regular', label, className }: IconProps) {
  const px = typeof size === 'number' ? size : ICON_SIZES[size];
  const a11y = label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true as const };
  return (
    <Component
      size={px}
      weight={weight}
      className={className ? `jgl-icon ${className}` : 'jgl-icon'}
      focusable="false"
      {...a11y}
    />
  );
}
