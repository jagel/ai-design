import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../testing/axe';
import { JglButton, type JglButtonVariant } from './button';
import type { JglRole, JglSize } from './types';

@Component({
  imports: [JglButton],
  template: `
    <button
      jgl-button
      [size]="size()"
      [color]="color()"
      [variant]="variant()"
      [block]="block()"
      (click)="clicks = clicks + 1"
    >
      Save
    </button>
    <button jgl-button type="submit">Send</button>
    <a jgl-button href="/docs">Docs</a>
    <button jgl-button disabled>Disabled</button>
  `,
})
class Host {
  size = signal<JglSize>('md');
  color = signal<JglRole>('primary');
  variant = signal<JglButtonVariant>('outline');
  block = signal(false);
  clicks = 0;
}

function setup() {
  const fixture = TestBed.createComponent(Host);
  fixture.detectChanges();
  const el = fixture.nativeElement as HTMLElement;
  const [save, send, docs, disabled] = [...el.querySelectorAll<HTMLElement>('.jgl-btn')];
  return { fixture, el, save: save!, send: send!, docs: docs!, disabled: disabled! };
}

describe('JglButton', () => {
  it('adds jgl-btn, type=button by default, and leaves the defaults off', () => {
    const { save } = setup();
    expect(save.classList).toContain('jgl-btn');
    expect(save.getAttribute('type')).toBe('button');
    for (const a of ['data-size', 'data-color', 'data-variant', 'data-block']) expect(save.hasAttribute(a)).toBe(false);
  });

  it('maps size, color, variant and block to data attributes, and updates them', () => {
    const { fixture, save } = setup();
    const host = fixture.componentInstance;
    host.size.set('lg');
    host.color.set('error');
    host.variant.set('solid');
    host.block.set(true);
    fixture.detectChanges();
    expect(save.dataset).toMatchObject({ size: 'lg', color: 'error', variant: 'solid', block: '' });
    host.variant.set('outline');
    fixture.detectChanges();
    expect(save.hasAttribute('data-variant')).toBe(false);
  });

  it('keeps an explicit type, and sets no type on a link', () => {
    const { send, docs } = setup();
    expect(send.getAttribute('type')).toBe('submit');
    expect(docs.hasAttribute('type')).toBe(false);
    expect(docs.classList).toContain('jgl-btn');
  });

  it('handles clicks on the native element', () => {
    const { fixture, save } = setup();
    save.click();
    expect(fixture.componentInstance.clicks).toBe(1);
  });

  it('has no axe violations', async () => {
    const { el } = setup();
    await expectNoAxeViolations(el);
  });
});
