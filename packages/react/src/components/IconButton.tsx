import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import type { Role, Size } from '../types';

export type IconButtonVariant = 'ghost' | 'soft' | 'outline' | 'solid';

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'color'> {
  /** The action name. Set as both aria-label and data-tooltip. */
  label: string;
  /** Diameter 30 / 36 / 44px. Default `md`. Match neighbouring Buttons. */
  size?: Size | undefined;
  /** Palette role or 'neutral'. Default `neutral`. */
  color?: 'neutral' | Role | undefined;
  /** Visual weight. Default `ghost`. */
  variant?: IconButtonVariant | undefined;
  /** Tooltip placement. Default `top`. */
  tooltipPlacement?: 'top' | 'bottom' | undefined;
  /** A count in the top-right corner. Hidden when 0. */
  badge?: number | undefined;
  /** One icon, e.g. `<Icon icon={PencilIcon} />`. No text. */
  children: ReactNode;
}

/** Renders `<button class="jgl-icon-btn">` with a tooltip and aria-label from `label`.
 *  Styles come from @jagel/ui-css. Written by qwen3-coder:30b (#32), reviewed by Claude. */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { label, size, color, variant, tooltipPlacement, badge, className, type = 'button', ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      aria-label={label}
      data-tooltip={label}
      data-size={size === 'md' ? undefined : size}
      data-color={color === 'neutral' ? undefined : color}
      data-variant={variant === 'ghost' ? undefined : variant}
      data-tooltip-placement={tooltipPlacement === 'top' ? undefined : tooltipPlacement}
      data-badge={badge?.toString()}
      className={className ? `jgl-icon-btn ${className}` : 'jgl-icon-btn'}
      {...rest}
    />
  );
});
