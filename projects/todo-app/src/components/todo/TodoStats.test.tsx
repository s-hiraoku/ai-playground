import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { TodoStats } from './TodoStats';
import { useTodoStore } from '../../store/useTodoStore';
import { act, renderHook } from '@testing-library/react';

describe('TodoStats', () => {
  beforeEach(() => {
    const { result } = renderHook(() => useTodoStore());
    act(() => {
      result.current.clearAll();
    });
  });

  it('should display zero stats when no todos', () => {
    render(<TodoStats />);

    expect(screen.getByText('Total')).toBeInTheDocument();
    expect(screen.getByText('Pending')).toBeInTheDocument();
    expect(screen.getByText('Completed')).toBeInTheDocument();

    const zeros = screen.getAllByText('0');
    expect(zeros.length).toBeGreaterThan(0);
  });

  it('should display correct todo counts', () => {
    const { result } = renderHook(() => useTodoStore());

    act(() => {
      result.current.addTodo({ title: 'Pending Todo', priority: 'low' });
      result.current.addTodo({ title: 'Completed Todo', priority: 'medium' });
    });

    const completedId = result.current.todos[1].id;

    act(() => {
      result.current.toggleTodoStatus(completedId);
    });

    render(<TodoStats />);

    expect(screen.getByText('Total')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.getByText('Pending')).toBeInTheDocument();
    expect(screen.getByText('Completed')).toBeInTheDocument();
  });
});
