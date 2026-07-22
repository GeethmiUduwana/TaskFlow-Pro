import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Button } from '../../components/common/Button';

describe('Button', () => {
  it('renders children text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('calls onClick when clicked', () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Click</Button>);
    fireEvent.click(screen.getByText('Click'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('is disabled when disabled prop is true', () => {
    const handleClick = vi.fn();
    render(<Button disabled onClick={handleClick}>Click</Button>);
    fireEvent.click(screen.getByText('Click'));
    expect(handleClick).not.toHaveBeenCalled();
    expect(screen.getByRole('button')).toBeDisabled();
  });

  it('is disabled when isLoading is true', () => {
    render(<Button isLoading>Submit</Button>);
    expect(screen.getByRole('button')).toBeDisabled();
  });

  it('shows spinner when isLoading is true', () => {
    render(<Button isLoading>Submit</Button>);
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('does not show spinner when isLoading is false', () => {
    render(<Button>Submit</Button>);
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('renders leftIcon when not loading', () => {
    const icon = <span data-testid="icon">Icon</span>;
    render(<Button leftIcon={icon}>Submit</Button>);
    expect(screen.getByTestId('icon')).toBeInTheDocument();
  });

  it('does not show leftIcon when loading', () => {
    const icon = <span data-testid="icon">Icon</span>;
    render(<Button isLoading leftIcon={icon}>Submit</Button>);
    expect(screen.queryByTestId('icon')).not.toBeInTheDocument();
  });

  it('applies variant classes', () => {
    const { rerender } = render(<Button variant="primary">Btn</Button>);
    expect(screen.getByRole('button').className).toContain('bg-brand-600');

    rerender(<Button variant="danger">Btn</Button>);
    expect(screen.getByRole('button').className).toContain('bg-rose-600');
  });

  it('applies size classes', () => {
    const { rerender } = render(<Button size="sm">Btn</Button>);
    expect(screen.getByRole('button').className).toContain('text-xs');

    rerender(<Button size="lg">Btn</Button>);
    expect(screen.getByRole('button').className).toContain('text-base');
  });
});
