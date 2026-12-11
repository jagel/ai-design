# Fixture for check-examples.test.mjs

The first two blocks are correct; every block after `# bad` has the problems the test expects.

# good
```tsx
import '@jagel/ui-css';
import { FloppyDiskIcon } from '@phosphor-icons/react';
import { Button, Icon } from '@jagel/ui-react';

export function Save() {
  return (
    <Button variant="solid" onClick={() => console.log('saved')}>
      <Icon icon={FloppyDiskIcon} size="sm" />
      Save
    </Button>
  );
}
```
```ts
import { Component } from '@angular/core';
import { JglButton, JglIcon } from '@jagel/ui-angular';
import { phFloppyDisk } from '@jagel/ui-angular/icons';

@Component({
  selector: 'app-save',
  imports: [JglButton, JglIcon],
  template: `
    <button jgl-button variant="solid" (click)="save()">
      <jgl-icon [icon]="phFloppyDisk" size="sm" />
      Save
    </button>
  `,
})
export class SaveComponent {
  protected readonly phFloppyDisk = phFloppyDisk;
  save(): void {}
}
```
# bad
```tsx
import { Button } from '@jagel/ui-react';
import { TrashIcon } from '@phosphor-icons/react';
export const X = () => <Button kind="primary" style={{ color: '#fff', padding: '8px' }}>x</Button>;
export const Y = () => <Button><TrashIcon /></Button>;
```
```ts
import { Component } from '@angular/core';
import { JglButton } from '@jagel/ui-angular';
import { phNotAnIcon } from '@jagel/ui-angular/icons';
@Component({
  selector: 'app-bad',
  imports: [JglButton],
  template: `<button jgl-button variant="filled" tone="x"><jgl-icon [icon]="phNotAnIcon" /></button>
  <button jgl-icon-button><span class="jgl-nope mdi-pencil"></span></button>`,
})
export class Bad { protected readonly phNotAnIcon = phNotAnIcon; }
```
```css
.card { background: var(--brand-bg); border-radius: 6px; color: rgb(0 0 0); }
```
```html
<html data-theme="jagel-blue"><jgl-text-line [(error)]="e" /></html>
```
