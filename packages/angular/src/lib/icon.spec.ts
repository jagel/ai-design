import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { phCheck, phTrash } from '@jagel/ui-angular/icons';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../testing/axe';
import { JglIcon } from './icon';
import type { JglSize } from './types';

@Component({
  imports: [JglIcon],
  template: `
    <jgl-icon [icon]="trash" [size]="size()" [weight]="weight()" />
    <jgl-icon [icon]="check" label="Saved" />
  `,
})
class Host {
  trash = phTrash;
  check = phCheck;
  size = signal<JglSize | number>('md');
  weight = signal<'regular' | 'fill'>('regular');
}

function setup() {
  const fixture = TestBed.createComponent(Host);
  fixture.detectChanges();
  const [plain, labelled] = [...(fixture.nativeElement as HTMLElement).querySelectorAll('jgl-icon')];
  return { fixture, plain: plain!, labelled: labelled! };
}

describe('JglIcon', () => {
  it('renders the Phosphor paths at 20px, decorative by default', () => {
    const { plain } = setup();
    const svg = plain.querySelector('svg')!;
    expect(svg.getAttribute('width')).toBe('20');
    expect(svg.getAttribute('viewBox')).toBe('0 0 256 256');
    expect([...svg.querySelectorAll('path')].map((p) => p.getAttribute('d'))).toEqual(phTrash.regular);
    expect(plain.getAttribute('aria-hidden')).toBe('true');
    expect(plain.hasAttribute('role')).toBe(false);
  });

  it('maps sizes, accepts px and switches to the fill weight', () => {
    const { fixture, plain } = setup();
    const width = () => plain.querySelector('svg')!.getAttribute('width');
    for (const [size, px] of [
      ['sm', '17'],
      ['lg', '23'],
      [32, '32'],
    ] as const) {
      fixture.componentInstance.size.set(size);
      fixture.detectChanges();
      expect(width()).toBe(px);
    }
    fixture.componentInstance.weight.set('fill');
    fixture.detectChanges();
    expect(plain.querySelector('path')!.getAttribute('d')).toBe(phTrash.fill[0]);
  });

  it('becomes an image with a label, with no axe violations', async () => {
    const { fixture, labelled } = setup();
    expect(labelled.getAttribute('role')).toBe('img');
    expect(labelled.getAttribute('aria-label')).toBe('Saved');
    expect(labelled.hasAttribute('aria-hidden')).toBe(false);
    await expectNoAxeViolations(fixture.nativeElement);
  });
});
