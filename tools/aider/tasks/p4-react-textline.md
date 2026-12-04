# Task: React TextLine and its test (story #32)

IMPORTANT: when you write a file, put its FULL path from the repository root on the line before the code block, exactly as written here (for example packages/react/src/components/TextLine.tsx), not just the file name.

Create two files by copying the patterns of packages/react/src/components/Button.tsx and packages/react/src/components/Button.test.tsx (same import style, forwardRef, JSDoc on props, same test structure and the expectNoAxeViolations helper from '../../test/axe').

1. packages/react/src/components/TextLine.tsx
2. packages/react/src/components/TextLine.test.tsx

## TextLine.tsx

A text field with a floating label. Export `TextLine` (forwardRef to HTMLInputElement) and `TextLineProps`. It renders exactly this structure (classes from @jagel/ui-css):

    <div class="jgl-textline" data-has-errors="true">            (data-has-errors only when there is an error)
      <input class="jgl-textline-input" id={id} placeholder=" " aria-invalid="true" aria-describedby={helperId} ...rest />
      <label class="jgl-textline-label" htmlFor={id}>{label}</label>
      <small class="jgl-textline-helper" id={helperId}>{error text or helper}</small>   (only when there is text to show)
    </div>

Props: `TextLineProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'placeholder'>` plus:
- `label: string` (required): the visible label.
- `helper?: ReactNode`: hint shown below the field.
- `error?: string | boolean`: when truthy the field is in the error state: the wrapper gets data-has-errors="true" and the input gets aria-invalid="true". When it is a non-empty string, that string is shown in the helper INSTEAD of `helper`.
- `className?: string`: added to the WRAPPER after 'jgl-textline' (not to the input).
- `id?: string`: the input id. When not given, generate one with React's useId().
- `type` defaults to 'text'.
- placeholder is always " " (one space): the CSS needs it to float the label. Users can't change it.
- helperId is `${id}-helper`. Set aria-describedby={helperId} on the input only when the helper element is rendered.
- every other prop (value, defaultValue, onChange, onBlur, disabled, required, name, autoComplete, ...) goes to the input.

## TextLine.test.tsx

Tests, in a describe('TextLine'):
- renders a labelled text input: getByLabelText('Email') is the input, of type text by default, with class jgl-textline-input and placeholder " "; the wrapper (input.parentElement) has class jgl-textline and no data-has-errors; no helper element (container.querySelector('.jgl-textline-helper') is null)
- shows the helper and links it with aria-describedby (helper="We never share it")
- error string: wrapper data-has-errors="true", input aria-invalid="true", the helper text is the error string (not the helper)
- error={true} with a helper: error state, and the helper text is still shown
- uses a given id and puts className on the wrapper
- forwards the ref to the input and passes onChange (type with userEvent.type(input, 'ab') and expect a vi.fn onChange called 2 times)
- has no axe violations (render one normal field with a helper and one with an error string)
