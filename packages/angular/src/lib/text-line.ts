import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  computed,
  forwardRef,
  input,
  model,
  signal,
} from '@angular/core';
import { NG_VALUE_ACCESSOR, type ControlValueAccessor } from '@angular/forms';

let nextId = 0;

/**
 * TextLine: `<jgl-text-line>` renders `.jgl-textline` from @jagel/ui-css.
 * Example: <jgl-text-line label="Email" type="email" formControlName="email" helper="We never share it" />
 * Set `error` after blur or submit, not on the first keystroke.
 *
 * Written by qwen3-coder:30b (#35), reviewed by Claude.
 */
@Component({
  selector: 'jgl-text-line',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => JglTextLine), multi: true }],
  host: {
    class: 'jgl-textline',
    '[attr.data-has-errors]': "hasError() ? 'true' : null",
  },
  template: `
    <input
      class="jgl-textline-input"
      [id]="inputId()"
      [type]="type()"
      placeholder=" "
      [value]="value()"
      [disabled]="isDisabled()"
      [attr.name]="name() || null"
      [attr.autocomplete]="autocomplete() || null"
      [attr.required]="required() ? '' : null"
      [attr.aria-invalid]="hasError() ? 'true' : null"
      [attr.aria-describedby]="helperText() ? helperId() : null"
      (input)="onInput($event)"
      (blur)="onTouched()"
    />
    <label class="jgl-textline-label" [for]="inputId()">{{ label() }}</label>
    @if (helperText()) {
      <small class="jgl-textline-helper" [id]="helperId()">{{ helperText() }}</small>
    }
  `,
})
export class JglTextLine implements ControlValueAccessor {
  /** The visible label. */
  readonly label = input.required<string>();
  /** Hint shown below the field. */
  readonly helper = input<string>();
  /** When truthy the field is in the error state. If a non-empty string, that string is shown in the helper instead of `helper`. */
  readonly error = input<string | boolean>(false);
  /** Any single-line type: text, email, password, number, search, tel. Default `text`. */
  readonly type = input<'text' | 'email' | 'password' | 'number' | 'search' | 'tel' | 'url'>('text');
  /** The input id. When not given, generate one. */
  readonly id = input<string>();
  /** The input name. */
  readonly name = input<string>();
  /** The input autocomplete. */
  readonly autocomplete = input<string>();
  /** Whether the field is required. */
  readonly required = input(false, { transform: booleanAttribute });
  /** Whether the field is disabled. */
  readonly disabled = input(false, { transform: booleanAttribute });
  /** The input value. */
  readonly value = model<string>('');

  private readonly generatedId = `jgl-text-line-${++nextId}`;
  protected readonly inputId = computed(() => this.id() ?? this.generatedId);
  protected readonly helperId = computed(() => `${this.inputId()}-helper`);
  protected readonly hasError = computed(() => !!this.error());
  protected readonly helperText = computed(() => {
    const e = this.error();
    return typeof e === 'string' && e ? e : this.helper();
  });

  private readonly formDisabled = signal(false);
  protected readonly isDisabled = computed(() => this.disabled() || this.formDisabled());

  private onChange: (value: string) => void = () => {};
  protected onTouched: () => void = () => {};

  protected onInput(event: Event): void {
    const v = (event.target as HTMLInputElement).value;
    this.value.set(v);
    this.onChange(v);
  }

  writeValue(value: string | null): void {
    this.value.set(value ?? '');
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.formDisabled.set(isDisabled);
  }
}
