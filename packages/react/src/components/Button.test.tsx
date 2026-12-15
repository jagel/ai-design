import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeViolations } from '../../test/axe';
import { Button } from './Button';

describe('Button', () => {
  it('renders a jgl-btn of type button with the defaults left off', () => {
    render(<Button>Save</Button>);
    const btn = screen.getByRole('button', { name: 'Save' });
    expect(btn).toHaveClass('jgl-btn');
    expect(btn).toHaveAttribute('type', 'button');
    for (const a of ['data-size', 'data-color', 'data-variant', 'data-block']) expect(btn).not.toHaveAttribute(a);
  });

  it('maps size, color, variant and block to data attributes', () => {
    render(
      <Button size="lg" color="error" variant="solid" block className="extra">
        Delete
      </Button>,
    );
    const btn = screen.getByRole('button');
    expect(btn).toHaveAttribute('data-size', 'lg');
    expect(btn).toHaveAttribute('data-color', 'error');
    expect(btn).toHaveAttribute('data-variant', 'solid');
    expect(btn).toHaveAttribute('data-block', '');
    expect(btn).toHaveClass('jgl-btn', 'extra');
  });

  it('keeps an explicit type and forwards the ref', () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <Button type="submit" ref={ref}>
        Send
      </Button>,
    );
    expect(ref.current).toBe(screen.getByRole('button'));
    expect(ref.current).toHaveAttribute('type', 'submit');
  });

  it('calls onClick, and not when disabled', async () => {
    const onClick = vi.fn();
    const { rerender } = render(<Button onClick={onClick}>Go</Button>);
    await userEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledTimes(1);
    rerender(
      <Button onClick={onClick} disabled>
        Go
      </Button>,
    );
    await userEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('has no axe violations', async () => {
    const { container } = render(
      <div>
        <Button>Save</Button>
        <Button variant="ghost" size="sm">
          Cancel
        </Button>
        <Button disabled>Disabled</Button>
      </div>,
    );
    await expectNoAxeViolations(container);
  });
});
