# Task: React IconButton and its test (story #32)

Create two files by copying the patterns of packages/react/src/components/Button.tsx and packages/react/src/components/Button.test.tsx exactly (same imports style, forwardRef, defaults left off as data attributes, same test structure and the expectNoAxeViolations helper).

1. packages/react/src/components/IconButton.tsx
2. packages/react/src/components/IconButton.test.tsx

## IconButton.tsx

Renders `<button class="jgl-icon-btn">` (styles come from @jagel/ui-css). Export `IconButton` (forwardRef to HTMLButtonElement), `IconButtonProps` and `IconButtonVariant`.

Props (IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, but omit the native `color` attribute with Omit<..., 'color'>):
- `label: string` (required): the action name. Set it as BOTH `aria-label` and `data-tooltip`.
- `size?: Size` ('sm' | 'md' | 'lg', from '../types'). Default 'md' → no data-size attribute.
- `color?: 'neutral' | Role` (Role from '../types'). Default 'neutral' → no data-color attribute.
- `variant?: IconButtonVariant` where `IconButtonVariant = 'ghost' | 'soft' | 'outline' | 'solid'`. Default 'ghost' → no data-variant attribute.
- `tooltipPlacement?: 'top' | 'bottom'`. Default 'top' → no data-tooltip-placement attribute.
- `badge?: number`: a count. When given, set `data-badge` to the number as a string (the CSS hides 0). When undefined, no attribute.
- `children`: the icon (for example `<Icon icon={PencilIcon} />`).
- `type` defaults to 'button'. `className` is added after 'jgl-icon-btn', like Button.

JSDoc comments on each prop, like Button.

## IconButton.test.tsx

Tests, in a describe('IconButton'):
- renders a jgl-icon-btn of type button, named by label (getByRole('button', { name: 'Edit' })), with data-tooltip equal to the label, and without data-size, data-color, data-variant, data-tooltip-placement and data-badge
- maps size, color, variant, tooltipPlacement and badge to data attributes (use size="lg" color="error" variant="soft" tooltipPlacement="bottom" badge={3} → data-badge "3")
- sets data-badge to "0" when badge is 0
- forwards the ref and calls onClick (use vi.fn and userEvent.click)
- has no axe violations (render two IconButtons with an `<Icon icon={PencilIcon} />` child; import Icon from './Icon' and PencilIcon from '@phosphor-icons/react')
