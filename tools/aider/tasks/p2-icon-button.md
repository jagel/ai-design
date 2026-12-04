# Task: write packages/css/src/components/icon-button.css (story #26)

Create packages/css/src/components/icon-button.css for the class .jgl-icon-btn. Copy the structure, comment style and conventions of packages/css/src/components/button.css exactly (private variables named --_jgl-*, one rule per state, the same transition list, the same :focus-visible ring, the same disabled rule). Use ONLY the --jgl-* variables named below. No hex colors, no rgb()/oklch(), no !important. Every class starts with jgl-.

## What it is

A circular button holding one icon and no text. Markup:

    <button class="jgl-icon-btn" type="button" aria-label="Edit" data-tooltip="Edit">
      <svg>...</svg>
    </button>

## Attributes and values

- data-size: sm | md (default) | lg
  - sm: width and height var(--jgl-control-sm), icon size 17px
  - md: width and height var(--jgl-control-md), icon size 20px
  - lg: width and height var(--jgl-control-lg), icon size 23px
- data-color: neutral (default) | primary | secondary | warning | error
- data-variant: ghost (default) | soft | outline | solid
- disabled or aria-disabled="true": same rule as button.css (opacity 0.45, cursor not-allowed, pointer-events none)

## Base

display inline-flex; align-items center; justify-content center; flex none; padding 0; border-radius var(--jgl-radius-full); border 1px solid (border color from the table); cursor pointer; outline none; position relative; font-size = the icon size (so an <i> icon font scales); child svg width and height = the icon size.
Transition: background-color, border-color, color, box-shadow and filter, each var(--jgl-duration-fast).

## Colors: background / icon color / border color

For neutral:
- ghost: transparent / var(--jgl-muted) / transparent
- soft: var(--jgl-surface-2) / var(--jgl-text) / transparent
- outline: transparent / var(--jgl-text) / var(--jgl-border-strong)
- solid: var(--jgl-text) / var(--jgl-bg) / var(--jgl-text)

For a role R (primary, secondary, warning, error):
- ghost: transparent / var(--jgl-R-text) / transparent
- soft: var(--jgl-R-soft) / var(--jgl-R-text) / transparent
- outline: transparent / var(--jgl-R-text) / var(--jgl-R)
- solid: var(--jgl-R) / var(--jgl-on-R) / var(--jgl-R)

Do this with private variables, like button.css: data-color sets --_jgl-c, --_jgl-c-text, --_jgl-c-soft and --_jgl-c-on, and each data-variant reads them. For neutral (the default) set: --_jgl-c: var(--jgl-text); --_jgl-c-text: var(--jgl-text); --_jgl-c-soft: var(--jgl-surface-2); --_jgl-c-on: var(--jgl-bg). Then add separate rules only for the two neutral differences: neutral ghost icon color var(--jgl-muted), and neutral outline border var(--jgl-border-strong). Use the selector .jgl-icon-btn:not([data-color]) or [data-color='neutral'] for neutral.

## States

- :hover: filter: brightness(1.12)
- :active: filter: brightness(0.94)
- :focus-visible: border-color var(--jgl-focus); color var(--jgl-focus-text); box-shadow 0 0 0 3px var(--jgl-focus-soft)

## Tooltip (pure CSS, from data-tooltip)

.jgl-icon-btn[data-tooltip]::after shows the text of data-tooltip: content attr(data-tooltip); position absolute; bottom calc(100% + 8px); left 50%; padding 4px 9px; border-radius 6px; background var(--jgl-text); color var(--jgl-bg); font-family var(--jgl-font-sans); font-size 12px; font-weight 500; line-height 1.4; white-space nowrap; pointer-events none; opacity 0; transform translate(-50%, 4px); transition opacity and transform var(--jgl-duration-fast).
On :hover and :focus-visible: opacity 1; transform translate(-50%, 0).
data-tooltip-placement="bottom": top calc(100% + 8px) and bottom auto instead.

## Badge (from data-badge)

.jgl-icon-btn[data-badge]::before shows the count: content attr(data-badge); position absolute; top 3px; right 3px; min-width 15px; height 15px; padding 0 4px; border-radius var(--jgl-radius-full); background var(--jgl-primary); color var(--jgl-on-primary); font-family var(--jgl-font-sans); font-size 10px; font-weight 600; line-height 15px; text-align center; pointer-events none; box-shadow 0 0 0 2px var(--jgl-surface).
Hidden when the value is 0: .jgl-icon-btn[data-badge='0']::before { display: none; }

## Header comment

Start the file with a comment like the one in button.css that lists the attributes and says it comes from the IconButton section of the Jagel page.
