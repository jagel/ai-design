# Task: Angular text line (a form control) and its test (story #35)

IMPORTANT: when you write a file, put its FULL path from the repository root on the line before the code block, exactly as written here, not just the file name.

Create two files. Copy the style of packages/angular/src/lib/button.ts and button.spec.ts (signal inputs, OnPush, JSDoc on each input, a Host component and setup() in the test, expectNoAxeViolations). The options match the React TextLine in packages/react/src/components/TextLine.tsx.

1. packages/angular/src/lib/text-line.ts
2. packages/angular/src/lib/text-line.spec.ts

## text-line.ts

Export class `JglTextLine`. It is a text field with a floating label and works with both reactive forms (formControl / formControlName) and template-driven forms (ngModel) by implementing ControlValueAccessor. Use exactly this:

    import { ChangeDetectionStrategy, Component, booleanAttribute, computed, forwardRef, input, model, signal } from '@angular/core';
    import { NG_VALUE_ACCESSOR, type ControlValueAccessor } from '@angular/forms';

    let nextId = 0;

    @Component({
      selector: 'jgl-text-line',
      changeDetection: ChangeDetectionStrategy.OnPush,
      providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => JglTextLine), multi: true }],
      host: {
        class: 'jgl-textline',
        '[attr.data-has-errors]': "hasError() ? 'true' : null",
      },
      template: (see below),
    })
    export class JglTextLine implements ControlValueAccessor { ... }

Template (the input comes BEFORE the label; placeholder is always one space):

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

Members:
- label = input.required<string>()  (the visible label)
- helper = input<string>()  (hint below the field)
- error = input<string | boolean>(false)  (truthy = error state; a non-empty string is shown INSTEAD of helper)
- type = input<'text' | 'email' | 'password' | 'number' | 'search' | 'tel' | 'url'>('text')
- id = input<string>()  (the input id; generated when not given)
- name = input<string>()
- autocomplete = input<string>()
- required = input(false, { transform: booleanAttribute })
- disabled = input(false, { transform: booleanAttribute })
- value = model<string>('')  (also supports [(value)] without forms)
- private readonly generatedId = `jgl-text-line-${++nextId}`
- protected readonly inputId = computed(() => this.id() ?? this.generatedId)
- protected readonly helperId = computed(() => `${this.inputId()}-helper`)
- protected readonly hasError = computed(() => !!this.error())
- protected readonly helperText = computed(() => { const e = this.error(); return typeof e === 'string' && e ? e : this.helper(); })
- private readonly formDisabled = signal(false)
- protected readonly isDisabled = computed(() => this.disabled() || this.formDisabled())
- private onChange: (value: string) => void = () => {}
- protected onTouched: () => void = () => {}
- protected onInput(event: Event): void  → read (event.target as HTMLInputElement).value, call this.value.set(v), then this.onChange(v)
- writeValue(value: string | null): void → this.value.set(value ?? '')
- registerOnChange(fn: (value: string) => void): void → this.onChange = fn
- registerOnTouched(fn: () => void): void → this.onTouched = fn
- setDisabledState(isDisabled: boolean): void → this.formDisabled.set(isDisabled)

Class JSDoc: example `<jgl-text-line label="Email" type="email" formControlName="email" helper="We never share it" />`, says it renders .jgl-textline from @jagel/ui-css, and to set `error` after blur or submit, not on the first keystroke.

## text-line.spec.ts

Use these imports:

    import { Component, signal } from '@angular/core';
    import { TestBed } from '@angular/core/testing';
    import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
    import { describe, expect, it } from 'vitest';
    import { expectNoAxeViolations } from '../testing/axe';
    import { JglTextLine } from './text-line';

Two host components:

    @Component({
      imports: [JglTextLine, ReactiveFormsModule],
      template: `<jgl-text-line label="Email" type="email" [helper]="helper()" [error]="error()" [formControl]="email" />`,
    })
    class ReactiveHost {
      email = new FormControl('ada@example.com');
      helper = signal<string | undefined>(undefined);
      error = signal<string | boolean>(false);
    }

    @Component({
      imports: [JglTextLine, FormsModule],
      template: `<jgl-text-line label="Name" id="name" [(ngModel)]="name" />`,
    })
    class TemplateHost {
      name = 'Ada';
    }

Helper to type into the input: set input.value = 'x' and call input.dispatchEvent(new Event('input')).

Tests in describe('JglTextLine'):
- renders the input before the label, linked by id (label.htmlFor === input.id), placeholder " ", type email, host class jgl-textline, no data-has-errors, no .jgl-textline-helper
- reactive forms: the input shows the control value 'ada@example.com'; typing 'grace@example.com' updates email.value; email.setValue('x@y.z') then fixture.detectChanges() updates the input value; email.disable() then fixture.detectChanges() disables the input; blur (dispatchEvent(new Event('blur'))) marks the control touched
- shows the helper with aria-describedby (set helper to 'We never share it')
- error string: host data-has-errors="true", input aria-invalid="true", the helper text is the error string; also check the host matches the CSS selector: host.matches(".jgl-textline[data-has-errors='true']") is true
- template-driven forms: after fixture.detectChanges() and await fixture.whenStable() and fixture.detectChanges(), the input shows 'Ada'; typing 'Grace' updates fixture.componentInstance.name; the input id is 'name'
- has no axe violations (ReactiveHost with helper 'We never share it')
