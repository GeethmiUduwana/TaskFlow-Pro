import { render, screen, act } from '@testing-library/react';
import { describe, it, expect, beforeEach } from 'vitest';
import { ThemeProvider } from '../../contexts/ThemeContext';
import { useTheme } from '../../hooks/useTheme';

const TestComponent = () => {
  const { theme, toggleTheme } = useTheme();
  return (
    <div>
      <span data-testid="theme">{theme}</span>
      <button onClick={toggleTheme}>toggle</button>
    </div>
  );
};

const renderWithProvider = () =>
  render(
    <ThemeProvider>
      <TestComponent />
    </ThemeProvider>
  );

describe('ThemeContext', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove('dark');
  });

  it('defaults to light theme', () => {
    renderWithProvider();
    expect(screen.getByTestId('theme')).toHaveTextContent('light');
  });

  it('toggles to dark theme', () => {
    renderWithProvider();
    act(() => {
      screen.getByText('toggle').click();
    });
    expect(screen.getByTestId('theme')).toHaveTextContent('dark');
  });

  it('adds dark class to html element when dark', () => {
    renderWithProvider();
    act(() => {
      screen.getByText('toggle').click();
    });
    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });

  it('removes dark class from html element when light', () => {
    renderWithProvider();
    act(() => {
      screen.getByText('toggle').click();
    });
    act(() => {
      screen.getByText('toggle').click();
    });
    expect(document.documentElement.classList.contains('dark')).toBe(false);
  });

  it('persists theme to localStorage', () => {
    renderWithProvider();
    act(() => {
      screen.getByText('toggle').click();
    });
    expect(localStorage.getItem('taskflow_theme')).toBe('dark');
  });

  it('loads persisted theme on mount', () => {
    localStorage.setItem('taskflow_theme', 'dark');
    renderWithProvider();
    expect(screen.getByTestId('theme')).toHaveTextContent('dark');
  });
});
