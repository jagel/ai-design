import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { expectNoAxeViolations } from '../../test/axe';
import { TextLine } from './TextLine';

describe('TextLine', () => {
  it('renders a labelled text input', () => {
    render(<TextLine label="Email" />);
    const input = screen.getByLabelText('Email');
    expect(input).toHaveClass('jgl-textline-input');
    expect(input).toHaveAttribute('type', 'text');
    expect(input).toHaveAttribute('placeholder', ' ');
    const wrapper = input.parentElement;
    expect(wrapper).toHaveClass('jgl-textline');
    expect(wrapper).not.toHaveAttribute('data-has-errors');
    expect(wrapper?.querySelector('.jgl-textline-helper')).toBeNull();
  });

  it('shows the helper and links it with aria-describedby', () => {
    render(<TextLine label="Email" helper="We never share it" />);
    const input = screen.getByLabelText('Email');
    expect(input).toHaveAttribute('aria-describedby', `${input.id}-helper`);
    const helper = screen.getByText('We never share it');
    expect(helper).toHaveClass('jgl-textline-helper');
  });

  it('error string: wrapper data-has-errors="true", input aria-invalid="true", the helper text is the error string', () => {
    render(<TextLine label="Email" error="Invalid email format" />);
    const input = screen.getByLabelText('Email');
    const wrapper = input.parentElement;
    expect(wrapper).toHaveAttribute('data-has-errors', 'true');
    expect(wrapper!.matches(".jgl-textline[data-has-errors='true']")).toBe(true); // the CSS selector
    expect(input).toHaveAttribute('aria-invalid', 'true');
    const helper = screen.getByText('Invalid email format');
    expect(helper).toHaveClass('jgl-textline-helper');
  });

  it('error={true} with a helper: error state, and the helper text is still shown', () => {
    render(<TextLine label="Email" error helper="We never share it" />);
    const input = screen.getByLabelText('Email');
    const wrapper = input.parentElement;
    expect(wrapper).toHaveAttribute('data-has-errors', 'true');
    expect(wrapper!.matches(".jgl-textline[data-has-errors='true']")).toBe(true); // the CSS selector
    expect(input).toHaveAttribute('aria-invalid', 'true');
    const helper = screen.getByText('We never share it');
    expect(helper).toHaveClass('jgl-textline-helper');
  });

  it('uses a given id and puts className on the wrapper', () => {
    render(<TextLine label="Email" id="custom-id" className="extra-class" />);
    const input = screen.getByLabelText('Email');
    expect(input).toHaveAttribute('id', 'custom-id');
    const wrapper = input.parentElement;
    expect(wrapper).toHaveClass('jgl-textline', 'extra-class');
  });

  it('forwards the ref to the input and passes onChange', async () => {
    const onChange = vi.fn();
    const ref = createRef<HTMLInputElement>();
    render(<TextLine label="Email" ref={ref} onChange={onChange} />);
    const input = screen.getByLabelText('Email');
    expect(ref.current).toBe(input);

    await userEvent.type(input, 'ab');
    expect(onChange).toHaveBeenCalledTimes(2);
  });

  it('has no axe violations', async () => {
    const { container } = render(
      <div>
        <TextLine label="Email" helper="We never share it" />
        <TextLine label="Email" error="Invalid email format" />
      </div>,
    );
    await expectNoAxeViolations(container);
  });
});
