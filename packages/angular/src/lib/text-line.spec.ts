import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../testing/axe';
import { JglTextLine } from './text-line';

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

function setupReactive() {
  const fixture = TestBed.createComponent(ReactiveHost);
  fixture.detectChanges();
  // el is the <jgl-text-line> host; helper() is looked up when called, since it renders conditionally
  const el = (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>('jgl-text-line')!;
  const input = el.querySelector<HTMLInputElement>('.jgl-textline-input')!;
  const label = el.querySelector<HTMLLabelElement>('.jgl-textline-label')!;
  const helper = () => el.querySelector<HTMLElement>('.jgl-textline-helper');
  return { fixture, el, input, label, helper };
}

function setupTemplate() {
  const fixture = TestBed.createComponent(TemplateHost);
  fixture.detectChanges();
  return fixture;
}

describe('JglTextLine', () => {
  it('renders the input before the label, linked by id, placeholder " ", type email, host class jgl-textline, no data-has-errors, no .jgl-textline-helper', () => {
    const { input, label, el, helper } = setupReactive();

    expect(input.nextElementSibling).toBe(label);
    expect(input.id).toBe(label.htmlFor);
    expect(input.placeholder).toBe(' ');
    expect(input.type).toBe('email');
    expect(el.classList).toContain('jgl-textline');
    expect(el.hasAttribute('data-has-errors')).toBe(false);
    expect(helper()).toBeNull();
  });

  it('reactive forms: the input shows the control value "ada@example.com"; typing "grace@example.com" updates email.value; email.setValue("x@y.z") then fixture.detectChanges() updates the input value; email.disable() then fixture.detectChanges() disables the input; blur (dispatchEvent(new Event("blur"))) marks the control touched', () => {
    const { fixture, input, el } = setupReactive();
    const host = fixture.componentInstance;

    // Check initial value
    expect(input.value).toBe('ada@example.com');

    // Simulate typing
    input.value = 'grace@example.com';
    input.dispatchEvent(new Event('input'));
    expect(host.email.value).toBe('grace@example.com');

    // Test setValue
    host.email.setValue('x@y.z');
    fixture.detectChanges();
    expect(input.value).toBe('x@y.z');

    // Test disable
    host.email.disable();
    fixture.detectChanges();
    expect(input.disabled).toBe(true);

    // Test touched
    input.dispatchEvent(new Event('blur'));
    expect(host.email.touched).toBe(true);
  });

  it('shows the helper with aria-describedby (set helper to "We never share it")', () => {
    const { fixture, input, helper } = setupReactive();
    const host = fixture.componentInstance;

    host.helper.set('We never share it');
    fixture.detectChanges();

    expect(helper()?.textContent?.trim()).toBe('We never share it');
    expect(input.getAttribute('aria-describedby')).toBe(`${input.id}-helper`);
  });

  it('error string: host data-has-errors="true", input aria-invalid="true", the helper text is the error string; also check the host matches the CSS selector: host.matches(".jgl-textline[data-has-errors=\'true\']") is true', () => {
    const { fixture, input, el, helper } = setupReactive();
    const host = fixture.componentInstance;

    host.error.set('Invalid email');
    fixture.detectChanges();

    expect(el.getAttribute('data-has-errors')).toBe('true');
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(helper()?.textContent?.trim()).toBe('Invalid email');
    expect(el.matches('.jgl-textline[data-has-errors="true"]')).toBe(true);
  });

  it('template-driven forms: after fixture.detectChanges() and await fixture.whenStable() and fixture.detectChanges(), the input shows "Ada"; typing "Grace" updates fixture.componentInstance.name; the input id is "name"', async () => {
    const fixture = setupTemplate();
    await fixture.whenStable();
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    const input = el.querySelector<HTMLInputElement>('.jgl-textline-input')!;

    expect(input.value).toBe('Ada');

    // Simulate typing
    input.value = 'Grace';
    input.dispatchEvent(new Event('input'));
    expect(fixture.componentInstance.name).toBe('Grace');
    expect(input.id).toBe('name');
  });

  it('has no axe violations (ReactiveHost with helper "We never share it")', async () => {
    const { fixture } = setupReactive();
    const host = fixture.componentInstance;

    host.helper.set('We never share it');
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    await expectNoAxeViolations(el);
  });
});
