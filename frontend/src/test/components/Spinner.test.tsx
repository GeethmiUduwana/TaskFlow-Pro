import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Spinner } from '../../components/common/Spinner';

describe('Spinner', () => {
  it('renders with default size', () => {
    render(<Spinner />);
    const spinner = screen.getByRole('status');
    expect(spinner).toBeInTheDocument();
    expect(spinner.className).toContain('w-6 h-6');
  });

  it('renders with sm size', () => {
    render(<Spinner size="sm" />);
    expect(screen.getByRole('status').className).toContain('w-4 h-4');
  });

  it('renders with lg size', () => {
    render(<Spinner size="lg" />);
    expect(screen.getByRole('status').className).toContain('w-10 h-10');
  });

  it('has animate-spin class', () => {
    render(<Spinner />);
    expect(screen.getByRole('status').className).toContain('animate-spin');
  });

  it('has sr-only text for accessibility', () => {
    render(<Spinner />);
    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('applies custom className', () => {
    render(<Spinner className="my-custom-class" />);
    expect(screen.getByRole('status').className).toContain('my-custom-class');
  });
});
