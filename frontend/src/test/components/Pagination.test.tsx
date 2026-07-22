import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { Pagination } from '../../components/tasks/Pagination';

describe('Pagination', () => {
  const defaultProps = {
    currentPage: 1,
    totalPages: 5,
    totalItems: 50,
    pageSize: 10,
    onPageChange: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders nothing when totalPages is 1', () => {
    const { container } = render(
      <Pagination {...defaultProps} totalPages={1} />
    );
    expect(container.firstChild).toBeNull();
  });

  it('renders showing text with correct range', () => {
    render(<Pagination {...defaultProps} />);
    expect(screen.getByText(/Showing/)).toBeInTheDocument();
    expect(screen.getByText((_, element) => {
      return element?.textContent === '1';
    })).toBeInTheDocument();
    expect(screen.getByText((_, element) => {
      return element?.textContent === '10';
    })).toBeInTheDocument();
    expect(screen.getByText((_, element) => {
      return element?.textContent === '50';
    })).toBeInTheDocument();
  });

  it('renders page info', () => {
    render(<Pagination {...defaultProps} />);
    expect(screen.getByText(/Page 1 of 5/)).toBeInTheDocument();
  });

  it('calls onPageChange with currentPage - 1 when Previous is clicked', () => {
    const onPageChange = vi.fn();
    render(<Pagination {...defaultProps} currentPage={3} onPageChange={onPageChange} />);
    fireEvent.click(screen.getByText('Previous'));
    expect(onPageChange).toHaveBeenCalledWith(2);
  });

  it('calls onPageChange with currentPage + 1 when Next is clicked', () => {
    const onPageChange = vi.fn();
    render(<Pagination {...defaultProps} currentPage={2} onPageChange={onPageChange} />);
    fireEvent.click(screen.getByText('Next'));
    expect(onPageChange).toHaveBeenCalledWith(3);
  });

  it('disables Previous when on first page', () => {
    render(<Pagination {...defaultProps} currentPage={1} />);
    expect(screen.getByText('Previous').closest('button')).toBeDisabled();
  });

  it('disables Next when on last page', () => {
    render(<Pagination {...defaultProps} currentPage={5} />);
    expect(screen.getByText('Next').closest('button')).toBeDisabled();
  });

  it('calculates correct range for middle page', () => {
    render(<Pagination {...defaultProps} currentPage={3} />);
    expect(screen.getByText('21')).toBeInTheDocument();
    expect(screen.getByText('30')).toBeInTheDocument();
  });

  it('calculates correct end for last page with remainder', () => {
    render(
      <Pagination
        {...defaultProps}
        currentPage={5}
        totalItems={43}
        pageSize={10}
      />
    );
    expect(screen.getByText('41')).toBeInTheDocument();
    expect(screen.getAllByText('43').length).toBeGreaterThanOrEqual(1);
  });
});
