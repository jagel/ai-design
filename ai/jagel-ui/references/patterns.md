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

## Toolbar

A search field, icon buttons for secondary actions, and one solid button for the main action, in a wrapping row. Keep secondary actions as IconButtons so the main action stands out.

### React

```tsx
import { Button, Icon, IconButton, TextLine } from '@jagel/ui-react';
import { ArrowClockwiseIcon, FunnelIcon, PlusIcon } from '@phosphor-icons/react';

export function ProjectsToolbar({
  query,
  onQueryChange,
  onRefresh,
  onNew,
}: {
  query: string;
  onQueryChange: (query: string) => void;
  onRefresh: () => void;
  onNew: () => void;
}) {
  return (
    <div className="jgl-cluster" data-gap="3">
      <TextLine label="Search projects" type="search" value={query} onChange={(e) => onQueryChange(e.target.value)} />
      <IconButton label="Refresh" onClick={onRefresh}>
        <Icon icon={ArrowClockwiseIcon} />
      </IconButton>
      <IconButton label="Filter">
        <Icon icon={FunnelIcon} />
      </IconButton>
      <Button variant="solid" onClick={onNew}>
        <Icon icon={PlusIcon} size="sm" />
        New project
      </Button>
    </div>
  );
}
```

### Angular

```ts
import { Component, model, output } from '@angular/core';
import { JglButton, JglIcon, JglIconButton, JglTextLine } from '@jagel/ui-angular';
import { phArrowClockwise, phFunnel, phPlus } from '@jagel/ui-angular/icons';

@Component({
  selector: 'app-projects-toolbar',
  imports: [JglButton, JglIcon, JglIconButton, JglTextLine],
  template: `
    <div class="jgl-cluster" data-gap="3">
      <jgl-text-line label="Search projects" type="search" [(value)]="query" />
      <button jgl-icon-button label="Refresh" (click)="refresh.emit()">
        <jgl-icon [icon]="phArrowClockwise" />
      </button>
      <button jgl-icon-button label="Filter">
        <jgl-icon [icon]="phFunnel" />
      </button>
      <button jgl-button variant="solid" (click)="create.emit()">
        <jgl-icon [icon]="phPlus" size="sm" />
        New project
      </button>
    </div>
  `,
})
export class ProjectsToolbarComponent {
  readonly query = model('');
  readonly refresh = output();
  readonly create = output();

  protected readonly phArrowClockwise = phArrowClockwise;
  protected readonly phFunnel = phFunnel;
  protected readonly phPlus = phPlus;
}
```

## Form with validation errors

Each field shows its error after the user leaves it, and submitting marks every field as touched. A server-side error (a wrong current password) comes in from outside and goes straight into that field's `error`.

### React

```tsx
import { useState, type FormEvent } from 'react';
import { Button, TextLine } from '@jagel/ui-react';

export function ChangePasswordForm({
  currentPasswordError,
  onCancel,
  onSubmit,
}: {
  currentPasswordError: string | false;
  onCancel: () => void;
  onSubmit: (current: string, next: string) => void;
}) {
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const touch = (field: string) => setTouched((t) => ({ ...t, [field]: true }));

  const nextError = touched.next && next.length < 12 ? 'Use at least 12 characters' : false;
  const confirmError = touched.confirm && confirm !== next ? "The passwords don't match" : false;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    touch('current');
    touch('next');
    touch('confirm');
    if (next.length >= 12 && confirm === next) {
      onSubmit(current, next);
    }
  }

  return (
    <form className="jgl-stack" data-gap="6" onSubmit={submit} noValidate>
      <h2 className="jgl-title">Change password</h2>
      <TextLine
        label="Current password"
        type="password"
        autoComplete="current-password"
        value={current}
        onChange={(e) => setCurrent(e.target.value)}
        error={currentPasswordError}
      />
      <TextLine
        label="New password"
        type="password"
        autoComplete="new-password"
        helper="At least 12 characters"
        value={next}
        onChange={(e) => setNext(e.target.value)}
        onBlur={() => touch('next')}
        error={nextError}
      />
      <TextLine
        label="Repeat new password"
        type="password"
        autoComplete="new-password"
        value={confirm}
        onChange={(e) => setConfirm(e.target.value)}
        onBlur={() => touch('confirm')}
        error={confirmError}
      />
      <div className="jgl-cluster" data-gap="3">
        <Button variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="solid">
          Change password
        </Button>
      </div>
    </form>
  );
}
```

### Angular

```ts
import { Component, inject, input, output } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { JglButton, JglTextLine } from '@jagel/ui-angular';

@Component({
  selector: 'app-change-password-form',
  imports: [ReactiveFormsModule, JglButton, JglTextLine],
  template: `
    <form class="jgl-stack" data-gap="6" [formGroup]="form" (ngSubmit)="submit()" novalidate>
      <h2 class="jgl-title">Change password</h2>
      <jgl-text-line
        label="Current password"
        type="password"
        autocomplete="current-password"
        formControlName="current"
        [error]="currentPasswordError()"
      />
      <jgl-text-line
        label="New password"
        type="password"
        autocomplete="new-password"
        helper="At least 12 characters"
        formControlName="next"
        [error]="nextError()"
      />
      <jgl-text-line
        label="Repeat new password"
        type="password"
        autocomplete="new-password"
        formControlName="confirm"
        [error]="confirmError()"
      />
      <div class="jgl-cluster" data-gap="3">
        <button jgl-button variant="ghost" (click)="cancel.emit()">Cancel</button>
        <button jgl-button type="submit" variant="solid">Change password</button>
      </div>
    </form>
  `,
})
export class ChangePasswordFormComponent {
  readonly currentPasswordError = input<string | false>(false);
  readonly cancel = output();
  readonly changePassword = output<{ current: string; next: string }>();

  protected readonly form = inject(NonNullableFormBuilder).group({
    current: ['', Validators.required],
    next: ['', [Validators.required, Validators.minLength(12)]],
    confirm: ['', Validators.required],
  });

  protected nextError(): string | false {
    const c = this.form.controls.next;
    if (c.touched && c.invalid) return 'Use at least 12 characters';
    return false;
  }

  protected confirmError(): string | false {
    const c = this.form.controls.confirm;
    if (c.touched && c.value !== this.form.controls.next.value) return "The passwords don't match";
    return false;
  }

  protected submit(): void {
    this.form.markAllAsTouched();
    if (this.form.valid && this.form.controls.confirm.value === this.form.controls.next.value) {
      const { current, next } = this.form.getRawValue();
      this.changePassword.emit({ current, next });
    }
  }
}
```

## Dialog content and footer

A confirmation: title, a sentence that says what will happen, then the actions with the safe one first. The destructive action is the solid one, in `color="error"`. A footer with three actions keeps one solid button. The dialog's own frame (overlay, focus trap) isn't part of 0.1.0: put this content inside your dialog element.

### React

```tsx
import { Button } from '@jagel/ui-react';

export function DeleteProjectConfirm({
  name,
  tasks,
  onCancel,
  onDelete,
}: {
  name: string;
  tasks: number;
  onCancel: () => void;
  onDelete: () => void;
}) {
  return (
    <div className="jgl-stack" data-gap="6">
      <div className="jgl-stack" data-gap="2">
        <h2 className="jgl-title">Delete “{name}”?</h2>
        <p className="jgl-body jgl-muted">This deletes the project and its {tasks} tasks. You can't undo it.</p>
      </div>
      <div className="jgl-cluster" data-gap="3">
        <Button variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button color="error" variant="solid" onClick={onDelete}>
          Delete project
        </Button>
      </div>
    </div>
  );
}

export function UnsavedChangesFooter({
  onDiscard,
  onKeepEditing,
  onSave,
}: {
  onDiscard: () => void;
  onKeepEditing: () => void;
  onSave: () => void;
}) {
  return (
    <div className="jgl-cluster" data-gap="3">
      <Button variant="ghost" color="error" onClick={onDiscard}>
        Discard
      </Button>
      <Button onClick={onKeepEditing}>Keep editing</Button>
      <Button variant="solid" onClick={onSave}>
        Save changes
      </Button>
    </div>
  );
}
```

### Angular

```ts
import { Component, input, output } from '@angular/core';
import { JglButton } from '@jagel/ui-angular';

@Component({
  selector: 'app-delete-project-confirm',
  imports: [JglButton],
  template: `
    <div class="jgl-stack" data-gap="6">
      <div class="jgl-stack" data-gap="2">
        <h2 class="jgl-title">Delete “{{ name() }}”?</h2>
        <p class="jgl-body jgl-muted">This deletes the project and its {{ tasks() }} tasks. You can't undo it.</p>
      </div>
      <div class="jgl-cluster" data-gap="3">
        <button jgl-button variant="ghost" (click)="cancel.emit()">Cancel</button>
        <button jgl-button color="error" variant="solid" (click)="confirm.emit()">Delete project</button>
      </div>
    </div>
  `,
})
export class DeleteProjectConfirmComponent {
  readonly name = input.required<string>();
  readonly tasks = input(0);
  readonly cancel = output();
  readonly confirm = output();
}

// Footer for unsaved changes dialog
@Component({
  selector: 'app-unsaved-changes-footer',
  imports: [JglButton],
  template: `
    <div class="jgl-cluster" data-gap="3">
      <button jgl-button variant="ghost" color="error" (click)="discard.emit()">Discard</button>
      <button jgl-button (click)="keepEditing.emit()">Keep editing</button>
      <button jgl-button variant="solid" (click)="save.emit()">Save changes</button>
    </div>
  `,
})
export class UnsavedChangesFooterComponent {
  readonly discard = output();
  readonly keepEditing = output();
  readonly save = output();
}
```

## Theme setting

Every theme as a button, the current one marked with `variant="soft"` and `aria-pressed`. The list comes from the theme API, so a new theme shows up without changing this code.

### React

```tsx
import { Button, useTheme, type Theme } from '@jagel/ui-react';

const LABELS: Record<Theme, string> = { 'jagel-dark': 'Dark', 'jagel-light': 'Light' };

// Render it inside <ThemeProvider>: useTheme() throws outside it.
export function AppearanceSetting() {
  const { theme, setTheme, themes } = useTheme();

  return (
    <section className="jgl-stack" data-gap="3">
      <h2 className="jgl-title">Appearance</h2>
      <p className="jgl-small jgl-muted">Applies to this browser.</p>
      <div className="jgl-cluster" data-gap="2">
        {themes.map((t) => (
          <Button
            key={t}
            variant={t === theme ? 'soft' : 'outline'}
            aria-pressed={t === theme}
            onClick={() => setTheme(t)}
          >
            {LABELS[t]}
          </Button>
        ))}
      </div>
    </section>
  );
}
```

### Angular

```ts
import { Component, inject } from '@angular/core';
import { JglButton, JglThemeService, type Theme } from '@jagel/ui-angular';

const LABELS: Record<Theme, string> = {
  'jagel-dark': 'Dark',
  'jagel-light': 'Light',
};

@Component({
  selector: 'app-appearance-setting',
  imports: [JglButton],
  template: `
    <section class="jgl-stack" data-gap="3">
      <h2 class="jgl-title">Appearance</h2>
      <p class="jgl-small jgl-muted">Applies to this browser.</p>
      <div class="jgl-cluster" data-gap="2">
        @for (t of themes.themes; track t) {
          <button
            jgl-button
            [variant]="t === themes.theme() ? 'soft' : 'outline'"
            [attr.aria-pressed]="t === themes.theme()"
            (click)="themes.setTheme(t)"
          >
            {{ labels[t] }}
          </button>
        }
      </div>
    </section>
  `,
})
export class AppearanceSettingComponent {
  protected readonly themes = inject(JglThemeService);
  protected readonly labels = LABELS;
}
```
