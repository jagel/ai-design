import { forwardRef, type ButtonHTMLAttributes } from 'react';
import type { Role, Size } from '../types';

export type ButtonVariant = 'outline' | 'solid' | 'soft' | 'ghost';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Height 30 / 36 / 44px. Default `md`. */
  size?: Size | undefined;
  /** Palette role. Default `primary`. Use `error` only for destructive actions. */
  color?: Role | undefined;
  /** Visual weight. Default `outline`; use `solid` for at most one action per view. */
  variant?: ButtonVariant | undefined;
  /** Stretch to the container width. */
  block?: boolean | undefined;
}

/** Renders `<button class="jgl-btn">`. Styles come from @jagel/ui-css. */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { size, color, variant, block, className, type = 'button', ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={className ? `jgl-btn ${className}` : 'jgl-btn'}
      data-size={size === 'md' ? undefined : size}
      data-color={color === 'primary' ? undefined : color}
      data-variant={variant === 'outline' ? undefined : variant}
      data-block={block ? '' : undefined}
      {...rest}
    />
  );
});
