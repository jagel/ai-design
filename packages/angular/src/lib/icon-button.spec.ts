import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../testing/axe';
import { JglIconButton, type JglIconButtonVariant } from './icon-button';
import { JglIcon } from './icon';
import { phPencil } from '@jagel/ui-angular/icons';
import type { JglRole, JglSize } from './types';

@Component({
  imports: [JglIconButton, JglIcon],
  template: `
    <button
      jgl-icon-button
      [label]="label()"
      [size]="size()"
      [color]="color()"
      [variant]="variant()"
      [tooltipPlacement]="placement()"
      [badge]="badge()"
      (click)="clicks = clicks + 1"
    >
      <jgl-icon [icon]="pencil" />
    </button>
  `,
})
class Host {
  pencil = phPencil;
  label = signal('Edit');
  size = signal<JglSize>('md');
  color = signal<'neutral' | JglRole>('neutral');
  variant = signal<JglIconButtonVariant>('ghost');
  placement = signal<'top' | 'bottom'>('top');
  badge = signal<number | undefined>(undefined);
  clicks = 0;
}

function setup() {
  const fixture = TestBed.createComponent(Host);
  fixture.detectChanges();
  const el = fixture.nativeElement as HTMLElement;
  const [button] = [...el.querySelectorAll<HTMLElement>('.jgl-icon-btn')];
  return { fixture, el, button: button! };
}

describe('JglIconButton', () => {
  it('adds jgl-icon-btn, type=button, aria-label and data-tooltip from the label, and no data-size, data-color, data-variant, data-tooltip-placement or data-badge', () => {
    const { button } = setup();
    expect(button.classList).toContain('jgl-icon-btn');
    expect(button.getAttribute('type')).toBe('button');
    expect(button.getAttribute('aria-label')).toBe('Edit');
    expect(button.getAttribute('data-tooltip')).toBe('Edit');
    for (const a of ['data-size', 'data-color', 'data-variant', 'data-tooltip-placement', 'data-badge']) {
      expect(button.hasAttribute(a)).toBe(false);
    }
  });

  it('maps size, color, variant, placement and badge to data attributes', () => {
    const { fixture, button } = setup();
    const host = fixture.componentInstance;
    host.size.set('lg');
    host.color.set('error');
    host.variant.set('soft');
    host.placement.set('bottom');
    host.badge.set(3);
    fixture.detectChanges();
    expect(button.dataset).toMatchObject({
      size: 'lg',
      color: 'error',
      variant: 'soft',
      tooltipPlacement: 'bottom',
      badge: '3',
    });

    host.badge.set(0);
    fixture.detectChanges();
    expect(button.getAttribute('data-badge')).toBe('0');
  });

  it('updates aria-label and data-tooltip when the label changes', () => {
    const { fixture, button } = setup();
    const host = fixture.componentInstance;
    host.label.set('Save');
    fixture.detectChanges();
    expect(button.getAttribute('aria-label')).toBe('Save');
    expect(button.getAttribute('data-tooltip')).toBe('Save');
  });

  it('handles clicks on the native element', () => {
    const { fixture, button } = setup();
    button.click();
    expect(fixture.componentInstance.clicks).toBe(1);
  });

  it('has no axe violations', async () => {
    const { el } = setup();
    await expectNoAxeViolations(el);
  });
});
