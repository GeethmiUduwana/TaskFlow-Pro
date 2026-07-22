import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Input } from '../../components/common/Input';

describe('Input', () => {
  it('renders without label', () => {
    render(<Input placeholder="Enter text" />);
    expect(screen.getByPlaceholderText('Enter text')).toBeInTheDocument();
  });

  it('renders with label', () => {
    render(<Input label="Email" />);
    expect(screen.getByLabelText('Email')).toBeInTheDocument();
  });

  it('calls onChange when value changes', () => {
    const handleChange = vi.fn();
    render(<Input onChange={handleChange} />);
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'test' } });
    expect(handleChange).toHaveBeenCalledTimes(1);
  });

  it('displays error message', () => {
    render(<Input error="Required field" />);
    expect(screen.getByText('Required field')).toBeInTheDocument();
  });

  it('does not show helperText when error is present', () => {
    render(<Input error="Error" helperText="Help text" />);
    expect(screen.queryByText('Help text')).not.toBeInTheDocument();
  });

  it('shows helperText when no error', () => {
    render(<Input helperText="Help text" />);
    expect(screen.getByText('Help text')).toBeInTheDocument();
  });

  it('applies error styling', () => {
    render(<Input error="Error" />);
    const input = screen.getByRole('textbox');
    expect(input.className).toContain('border-rose-500');
  });

  it('renders leftIcon', () => {
    const icon = <span data-testid="icon">I</span>;
    render(<Input leftIcon={icon} />);
    expect(screen.getByTestId('icon')).toBeInTheDocument();
  });

  it('renders rightIcon', () => {
    const icon = <span data-testid="icon">I</span>;
    render(<Input rightIcon={icon} />);
    expect(screen.getByTestId('icon')).toBeInTheDocument();
  });

  it('is disabled when disabled prop is set', () => {
    render(<Input disabled />);
    expect(screen.getByRole('textbox')).toBeDisabled();
  });
});
