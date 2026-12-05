import { TrashIcon } from '@phosphor-icons/react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoAxeViolations } from '../../test/axe';
import { Icon } from './Icon';

describe('Icon', () => {
  it('is decorative by default, 20px, regular weight', () => {
    const { container } = render(<Icon icon={TrashIcon} />);
    const svg = container.querySelector('svg')!;
    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(svg).toHaveAttribute('width', '20');
    expect(svg).toHaveClass('jgl-icon');
  });

  it('maps sizes and accepts a number', () => {
    const { container } = render(
      <>
        <Icon icon={TrashIcon} size="sm" />
        <Icon icon={TrashIcon} size="lg" />
        <Icon icon={TrashIcon} size={32} />
      </>,
    );
    expect([...container.querySelectorAll('svg')].map((s) => s.getAttribute('width'))).toEqual(['17', '23', '32']);
  });

  it('becomes an image with a label', async () => {
    const { container } = render(<Icon icon={TrashIcon} label="Deleted" />);
    expect(screen.getByRole('img', { name: 'Deleted' })).toBeInTheDocument();
    await expectNoAxeViolations(container);
  });
});
