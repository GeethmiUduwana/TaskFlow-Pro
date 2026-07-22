import { render, screen, fireEvent, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { Toast } from '../../components/common/Toast';

describe('Toast', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders message', () => {
    render(<Toast type="success" message="It worked!" onClose={vi.fn()} />);
    expect(screen.getByText('It worked!')).toBeInTheDocument();
  });

  it('renders title when provided', () => {
    render(<Toast type="success" title="Done" message="It worked!" onClose={vi.fn()} />);
    expect(screen.getByText('Done')).toBeInTheDocument();
  });

  it('does not render title when not provided', () => {
    render(<Toast type="success" message="It worked!" onClose={vi.fn()} />);
    expect(screen.queryByRole('heading')).not.toBeInTheDocument();
  });

  it('calls onClose when close button is clicked', () => {
    const onClose = vi.fn();
    render(<Toast type="success" message="Test" onClose={onClose} />);
    fireEvent.click(screen.getByRole('button'));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('auto-closes after duration', () => {
    const onClose = vi.fn();
    render(<Toast type="success" message="Test" onClose={onClose} duration={3000} />);
    act(() => {
      vi.advanceTimersByTime(3000);
    });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('does not auto-close before duration', () => {
    const onClose = vi.fn();
    render(<Toast type="success" message="Test" onClose={onClose} duration={5000} />);
    act(() => {
      vi.advanceTimersByTime(4000);
    });
    expect(onClose).not.toHaveBeenCalled();
  });

  it('clears timer on unmount', () => {
    const onClose = vi.fn();
    const { unmount } = render(<Toast type="success" message="Test" onClose={onClose} duration={3000} />);
    unmount();
    act(() => {
      vi.advanceTimersByTime(5000);
    });
    expect(onClose).not.toHaveBeenCalled();
  });

  it('renders different types without error', () => {
    const types = ['success', 'error', 'warning', 'info'] as const;
    types.forEach((type) => {
      const { unmount } = render(<Toast type={type} message={`${type} msg`} onClose={vi.fn()} />);
      expect(screen.getByText(`${type} msg`)).toBeInTheDocument();
      unmount();
    });
  });
});
