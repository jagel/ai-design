import { forwardRef, type InputHTMLAttributes, type ReactNode, useId } from 'react';

export interface TextLineProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'placeholder'> {
  /** The visible label. */
  label: string;
  /** Hint shown below the field. */
  helper?: ReactNode | undefined;
  /** When truthy the field is in the error state. If a non-empty string, that string is shown in the helper instead of `helper`. */
  error?: string | boolean | undefined;
  /** Added to the wrapper after 'jgl-textline' (not to the input). */
  className?: string | undefined;
  /** The input id. When not given, generate one with React's useId(). */
  id?: string | undefined;
  /** Any single-line type: text, email, password, number, search, tel. Default `text`. */
  type?: InputHTMLAttributes<HTMLInputElement>['type'] | undefined;
}

/** A text field with a floating label: `.jgl-textline` from @jagel/ui-css. The label floats when the
 *  field is focused or has a value. Written by qwen3-coder:30b (#32), reviewed by Claude. */
export const TextLine = forwardRef<HTMLInputElement, TextLineProps>(function TextLine(
  { label, helper, error, className, id: idProp, type = 'text', ...rest },
  ref,
) {
  const generatedId = useId();
  const id = idProp ?? generatedId;
  const helperId = `${id}-helper`;
  const hasError = !!error;
  // a non-empty error string replaces the helper
  const showHelper = typeof error === 'string' && error ? error : helper;

  return (
    <div
      className={className ? `jgl-textline ${className}` : 'jgl-textline'}
      data-has-errors={hasError ? 'true' : undefined}
    >
      <input
        ref={ref}
        id={id}
        type={type}
        placeholder=" "
        aria-invalid={hasError ? 'true' : undefined}
        aria-describedby={showHelper ? helperId : undefined}
        className="jgl-textline-input"
        {...rest}
      />
      <label className="jgl-textline-label" htmlFor={id}>
        {label}
      </label>
      {showHelper && (
        <small className="jgl-textline-helper" id={helperId}>
          {showHelper}
        </small>
      )}
    </div>
  );
});
