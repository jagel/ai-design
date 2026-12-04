# Task: write packages/css/src/components/textline.css (story #26)

Create packages/css/src/components/textline.css for the TextLine component. Copy the comment style and conventions of packages/css/src/components/button.css (header comment listing the markup and attributes, one rule per state). Use ONLY the --jgl-* variables named below. No hex colors, no rgb()/oklch(), no !important. Every class starts with jgl-.

## Markup (the input comes BEFORE the label)

    <div class="jgl-textline" data-has-errors="true">
      <input class="jgl-textline-input" id="email" type="email" placeholder=" " aria-invalid="true" aria-describedby="email-help">
      <label class="jgl-textline-label" for="email">Email</label>
      <small class="jgl-textline-helper" id="email-help">Enter a valid email address</small>
    </div>

placeholder=" " (one space) is required: the label floats when the input is focused or not empty (:not(:placeholder-shown)).

## Rules, exactly

.jgl-textline: position relative; display flex; flex-direction column; gap 6px; min-width 0.

.jgl-textline-input: width 100%; height var(--jgl-control-field); margin 0; padding 22px 14px 6px; border 1px solid var(--jgl-border-strong); border-radius var(--jgl-radius-md); background var(--jgl-bg); color var(--jgl-text); caret-color var(--jgl-primary); font-family inherit; font-size var(--jgl-text-body-size); line-height 22px; outline none; transition: border-color var(--jgl-duration-base) var(--jgl-easing-ease), box-shadow var(--jgl-duration-base) var(--jgl-easing-ease).

.jgl-textline-input:focus (use :focus, not :focus-visible, for text fields): border-color var(--jgl-focus); box-shadow 0 0 0 3px var(--jgl-focus-soft).

.jgl-textline-label: position absolute; top 1px; left 15px; line-height 20px; font-size var(--jgl-text-body-size); white-space nowrap; pointer-events none; transform-origin left top; color var(--jgl-muted); transform translateY(15px) scale(1); transition: transform var(--jgl-duration-base) var(--jgl-easing-standard), color var(--jgl-duration-base) var(--jgl-easing-ease).

Floating label: .jgl-textline-input:focus + .jgl-textline-label and .jgl-textline-input:not(:placeholder-shown) + .jgl-textline-label get transform translateY(6px) scale(0.75).

Focused label color: .jgl-textline-input:focus + .jgl-textline-label gets color var(--jgl-focus-text).

.jgl-textline-helper: padding-left 14px; font-size 12.5px; line-height 1.4; color var(--jgl-muted). Put this exact comment on the line just before the font-size line:

    /* stylelint-disable-next-line jgl/token-values -- helper size; equals the code text size by chance */

Errors, when the wrapper has data-has-errors='true' (selector .jgl-textline[data-has-errors='true']):
- the input: border-color var(--jgl-error)
- the input on :focus: border-color var(--jgl-error) and box-shadow 0 0 0 3px var(--jgl-error-soft)
- the label (also when focused): color var(--jgl-error-text)
- the helper: color var(--jgl-error-text)

Disabled:
- .jgl-textline:has(.jgl-textline-input:disabled): opacity 0.45
- .jgl-textline-input:disabled: cursor not-allowed

## Header comment

Start the file with a comment that shows the markup in short, lists data-has-errors (true | false, default false), says placeholder=" " is required and the label goes after the input, and says it comes from the Textline section of the Jagel page.
