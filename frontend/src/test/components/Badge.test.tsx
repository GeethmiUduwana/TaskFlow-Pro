import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Badge } from '../../components/common/Badge';

describe('Badge', () => {
  it('renders children text', () => {
    render(<Badge>Active</Badge>);
    expect(screen.getByText('Active')).toBeInTheDocument();
  });

  it('renders with default variant', () => {
    render(<Badge>Test</Badge>);
    const badge = screen.getByText('Test').closest('span')!;
    expect(badge.className).toContain('bg-slate-100');
  });

  it('renders with success variant', () => {
    render(<Badge variant="success">Success</Badge>);
    const badge = screen.getByText('Success').closest('span')!;
    expect(badge.className).toContain('bg-emerald-50');
  });

  it('renders with danger variant', () => {
    render(<Badge variant="danger">Error</Badge>);
    const badge = screen.getByText('Error').closest('span')!;
    expect(badge.className).toContain('bg-rose-50');
  });

  it('renders dot when dot prop is true', () => {
    render(<Badge dot>With Dot</Badge>);
    const badge = screen.getByText('With Dot').closest('span')!;
    const dot = badge.querySelector('.rounded-full');
    expect(dot).toBeInTheDocument();
  });

  it('does not render dot by default', () => {
    render(<Badge>No Dot</Badge>);
    const badge = screen.getByText('No Dot').closest('span')!;
    const dots = badge.querySelectorAll('span.rounded-full');
    expect(dots.length).toBe(0);
  });

  it('applies sm size', () => {
    render(<Badge size="sm">Small</Badge>);
    const badge = screen.getByText('Small').closest('span')!;
    expect(badge.className).toContain('px-2');
  });

  it('applies md size (default)', () => {
    render(<Badge size="md">Medium</Badge>);
    const badge = screen.getByText('Medium').closest('span')!;
    expect(badge.className).toContain('px-2.5');
  });
});
