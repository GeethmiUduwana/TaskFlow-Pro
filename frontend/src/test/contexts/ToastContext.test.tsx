import { render, screen, act } from '@testing-library/react';
import { describe, it, expect, beforeEach } from 'vitest';
import { ToastProvider } from '../../contexts/ToastContext';
import { useToast } from '../../hooks/useToast';

const TestComponent = () => {
  const { showSuccess, showError, showInfo } = useToast();
  return (
    <div>
      <button onClick={() => showSuccess('Success msg', 'Success')}>success</button>
      <button onClick={() => showError('Error msg', 'Error')}>error</button>
      <button onClick={() => showInfo('Info msg', 'Info')}>info</button>
    </div>
  );
};

const renderWithProvider = () =>
  render(
    <ToastProvider>
      <TestComponent />
    </ToastProvider>
  );

describe('ToastContext', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('shows success toast', () => {
    renderWithProvider();
    act(() => {
      screen.getByText('success').click();
    });
    expect(screen.getByText('Success msg')).toBeInTheDocument();
    expect(screen.getByText('Success')).toBeInTheDocument();
  });

  it('shows error toast', () => {
    renderWithProvider();
    act(() => {
      screen.getByText('error').click();
    });
    expect(screen.getByText('Error msg')).toBeInTheDocument();
  });

  it('shows info toast', () => {
    renderWithProvider();
    act(() => {
      screen.getByText('info').click();
    });
    expect(screen.getByText('Info msg')).toBeInTheDocument();
  });

  it('shows default titles when not provided', () => {
    const WithoutTitle = () => {
      const { showSuccess } = useToast();
      return <button onClick={() => showSuccess('msg')}>show</button>;
    };
    render(
      <ToastProvider>
        <WithoutTitle />
      </ToastProvider>
    );
    act(() => {
      screen.getByText('show').click();
    });
    expect(screen.getByText('Success')).toBeInTheDocument();
  });

  it('dismisses toast after timeout', () => {
    vi.useFakeTimers();
    renderWithProvider();
    act(() => {
      screen.getByText('success').click();
    });
    expect(screen.getByText('Success msg')).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(5000);
    });
    expect(screen.queryByText('Success msg')).not.toBeInTheDocument();

    vi.useRealTimers();
  });
});
