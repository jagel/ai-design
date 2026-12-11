<!-- Jagel-UI v0.0.0 -->

# Jagel-UI patterns

Jagel-UI v0.0.0

Whole pieces of UI built from the Jagel-UI components, each in React and Angular. Copy the structure, then change the content. Every pattern follows the rules in `SKILL.md`: components first, `--jgl-*` variables only, one solid button per view, visible labels, errors after blur or submit.

Layout uses the helpers from `@jagel/ui-css`: `.jgl-stack` (a column) and `.jgl-cluster` (a wrapping row), with `data-gap` for the space step. Text uses the type classes (`.jgl-h3`, `.jgl-body`, `.jgl-small`, `.jgl-muted`).

## Sign-in form

A title, two fields and one solid submit button. Errors appear after the user submits, then update as they type. The fields use the right `type` and `autoComplete`, so password managers and mobile keyboards work.

### React

```tsx
import { useState, type FormEvent } from 'react';
import { Button, TextLine } from '@jagel/ui-react';

interface Errors {
  email?: string;
  password?: string;
}

function validate(email: string, password: string): Errors {
  const errors: Errors = {};
  if (!email) errors.email = 'Enter your email';
  else if (!/^\S+@\S+\.\S+$/.test(email)) errors.email = 'Enter a valid email, like name@example.com';
  if (!password) errors.password = 'Enter your password';
  return errors;
}

export function SignInForm({ onSignIn }: { onSignIn: (email: string, password: string) => Promise<void> }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [busy, setBusy] = useState(false);
  const errors = submitted ? validate(email, password) : {};

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    if (Object.keys(validate(email, password)).length) return;
    setBusy(true);
    try {
      await onSignIn(email, password);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="jgl-stack" data-gap="6" onSubmit={submit} noValidate>
      <div className="jgl-stack" data-gap="2">
        <h1 className="jgl-h3">Sign in</h1>
        <p className="jgl-body jgl-muted">Use the email you registered with.</p>
      </div>
      <TextLine
        label="Email"
        type="email"
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={errors.email}
      />
      <TextLine
        label="Password"
        type="password"
        autoComplete="current-password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        error={errors.password}
      />
      <Button type="submit" variant="solid" block disabled={busy}>
        {busy ? 'Signing in…' : 'Sign in'}
      </Button>
    </form>
  );
}
```

### Angular

```ts
import { Component, inject, input, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { JglButton, JglTextLine } from '@jagel/ui-angular';

@Component({
  selector: 'app-sign-in-form',
  imports: [ReactiveFormsModule, JglButton, JglTextLine],
  template: `
    <form class="jgl-stack" data-gap="6" [formGroup]="form" (ngSubmit)="submit()" novalidate>
      <div class="jgl-stack" data-gap="2">
        <h1 class="jgl-h3">Sign in</h1>
        <p class="jgl-body jgl-muted">Use the email you registered with.</p>
      </div>
      <jgl-text-line
        label="Email"
        type="email"
        autocomplete="email"
        formControlName="email"
        [error]="submitted() ? emailError() : false"
      />
      <jgl-text-line
        label="Password"
        type="password"
        autocomplete="current-password"
        formControlName="password"
        [error]="submitted() && form.controls.password.invalid ? 'Enter your password' : false"
      />
      <button jgl-button type="submit" variant="solid" block [disabled]="busy()">
        {{ busy() ? 'Signing in…' : 'Sign in' }}
      </button>
    </form>
  `,
})
export class SignInFormComponent {
  readonly signIn = input.required<(email: string, password: string) => Promise<void>>();

  protected readonly form = inject(NonNullableFormBuilder).group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });
  protected readonly submitted = signal(false);
  protected readonly busy = signal(false);

  protected emailError(): string | false {
    const c = this.form.controls.email;
    if (c.hasError('required')) return 'Enter your email';
    if (c.hasError('email')) return 'Enter a valid email, like name@example.com';
    return false;
  }

  protected async submit(): Promise<void> {
    this.submitted.set(true);
    if (this.form.invalid) return;
    const { email, password } = this.form.getRawValue();
    this.busy.set(true);
    try {
      await this.signIn()(email, password);
    } finally {
      this.busy.set(false);
    }
  }
}
```
