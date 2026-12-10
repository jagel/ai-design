import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeViolations } from '../../test/axe';
import { IconButton } from './IconButton';
import { Icon } from './Icon';
import { PencilIcon } from '@phosphor-icons/react';

describe('IconButton', () => {
  it('renders a jgl-icon-btn of type button, named by label, with data-tooltip equal to the label, and without data attributes', () => {
    render(
      <IconButton label="Edit">
        <Icon icon={PencilIcon} />
      </IconButton>,
    );
    const btn = screen.getByRole('button', { name: 'Edit' });
    expect(btn).toHaveClass('jgl-icon-btn');
    expect(btn).toHaveAttribute('type', 'button');
    expect(btn).toHaveAttribute('data-tooltip', 'Edit');
    for (const a of ['data-size', 'data-color', 'data-variant', 'data-tooltip-placement', 'data-badge']) {
      expect(btn).not.toHaveAttribute(a);
    }
  });

  it('maps size, color, variant, tooltipPlacement and badge to data attributes', () => {
    render(
      <IconButton label="Delete" size="lg" color="error" variant="soft" tooltipPlacement="bottom" badge={3}>
        <Icon icon={PencilIcon} />
      </IconButton>,
    );
    const btn = screen.getByRole('button');
    expect(btn).toHaveAttribute('data-size', 'lg');
    expect(btn).toHaveAttribute('data-color', 'error');
    expect(btn).toHaveAttribute('data-variant', 'soft');
    expect(btn).toHaveAttribute('data-tooltip-placement', 'bottom');
    expect(btn).toHaveAttribute('data-badge', '3');
  });

  it('sets data-badge to "0" when badge is 0', () => {
    render(
      <IconButton label="Clear" badge={0}>
        <Icon icon={PencilIcon} />
      </IconButton>,
    );
    const btn = screen.getByRole('button');
    expect(btn).toHaveAttribute('data-badge', '0');
  });

  it('forwards the ref and calls onClick', async () => {
    const ref = createRef<HTMLButtonElement>();
    const onClick = vi.fn();
    render(
      <IconButton label="Save" ref={ref} onClick={onClick}>
        <Icon icon={PencilIcon} />
      </IconButton>,
    );
    expect(ref.current).toBe(screen.getByRole('button'));
    await userEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('has no axe violations', async () => {
    const { container } = render(
      <div>
        <IconButton label="Edit">
          <Icon icon={PencilIcon} />
        </IconButton>
        <IconButton label="Delete" variant="soft" size="sm">
          <Icon icon={PencilIcon} />
        </IconButton>
        <IconButton label="Clear" badge={0}>
          <Icon icon={PencilIcon} />
        </IconButton>
      </div>,
    );
    await expectNoAxeViolations(container);
  });
});
