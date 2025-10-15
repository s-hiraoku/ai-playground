import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useTodoStore } from './useTodoStore';

describe('useTodoStore', () => {
  beforeEach(() => {
    const { result } = renderHook(() => useTodoStore());
    act(() => {
      result.current.clearAll();
    });
  });

  describe('addTodo', () => {
    it('should add a new todo', () => {
      const { result } = renderHook(() => useTodoStore());

      act(() => {
        result.current.addTodo({
          title: 'New Todo',
          priority: 'high',
        });
      });

      expect(result.current.todos).toHaveLength(1);
      expect(result.current.todos[0].title).toBe('New Todo');
      expect(result.current.todos[0].priority).toBe('high');
      expect(result.current.todos[0].status).toBe('pending');
    });

    it('should add multiple todos', () => {
      const { result } = renderHook(() => useTodoStore());

      act(() => {
        result.current.addTodo({ title: 'Todo 1', priority: 'low' });
        result.current.addTodo({ title: 'Todo 2', priority: 'medium' });
        result.current.addTodo({ title: 'Todo 3', priority: 'high' });
      });

      expect(result.current.todos).toHaveLength(3);
    });
  });

  describe('updateTodo', () => {
    it('should update an existing todo', () => {
      const { result } = renderHook(() => useTodoStore());

      act(() => {
        result.current.addTodo({ title: 'Original', priority: 'low' });
      });

      const todoId = result.current.todos[0].id;

      act(() => {
        result.current.updateTodo(todoId, {
          title: 'Updated',
          priority: 'high',
        });
      });

      const todo = result.current.todos.find((t) => t.id === todoId);
      expect(todo?.title).toBe('Updated');
      expect(todo?.priority).toBe('high');
    });

    it('should not affect other todos', () => {
      const { result } = renderHook(() => useTodoStore());

      act(() => {
        result.current.addTodo({ title: 'Todo 1', priority: 'low' });
        result.current.addTodo({ title: 'Todo 2', priority: 'medium' });
      });

      const todoId1 = result.current.todos[0].id;

      act(() => {
        result.current.updateTodo(todoId1, { title: 'Updated Todo 1' });
      });

      expect(result.current.todos).toHaveLength(2);
      expect(result.current.todos[1].title).toBe('Todo 2');
    });
  });

  describe('deleteTodo', () => {
    it('should delete a todo', () => {
      const { result } = renderHook(() => useTodoStore());

      act(() => {
        result.current.addTodo({ title: 'To be deleted', priority: 'low' });
      });

      const todoId = result.current.todos[0].id;

      act(() => {
        result.current.deleteTodo(todoId);
      });

      expect(result.current.todos).toHaveLength(0);
    });

    it('should delete only the specified todo', () => {
      const { result } = renderHook(() => useTodoStore());

      act(() => {
        result.current.addTodo({ title: 'Todo 1', priority: 'low' });
        result.current.addTodo({ title: 'Todo 2', priority: 'medium' });
      });

      const todoId1 = result.current.todos[0].id;

      act(() => {
        result.current.deleteTodo(todoId1);
      });

      expect(result.current.todos).toHaveLength(1);
      expect(result.current.todos[0].title).toBe('Todo 2');
    });
  });

  describe('toggleTodoStatus', () => {
    it('should toggle status from pending to completed', () => {
      const { result } = renderHook(() => useTodoStore());

      act(() => {
        result.current.addTodo({ title: 'Test', priority: 'medium' });
      });

      const todoId = result.current.todos[0].id;

      act(() => {
        result.current.toggleTodoStatus(todoId);
      });

      const todo = result.current.todos.find((t) => t.id === todoId);
      expect(todo?.status).toBe('completed');
      expect(todo?.completedAt).toBeInstanceOf(Date);
    });

    it('should toggle status from completed to pending', () => {
      const { result } = renderHook(() => useTodoStore());

      act(() => {
        result.current.addTodo({ title: 'Test', priority: 'medium' });
      });

      const todoId = result.current.todos[0].id;

      act(() => {
        result.current.toggleTodoStatus(todoId); // Complete
      });

      act(() => {
        result.current.toggleTodoStatus(todoId); // Reopen
      });

      const todo = result.current.todos.find((t) => t.id === todoId);
      expect(todo?.status).toBe('pending');
      expect(todo?.completedAt).toBeUndefined();
    });
  });

  describe('setFilter', () => {
    it('should set filter', () => {
      const { result } = renderHook(() => useTodoStore());

      act(() => {
        result.current.setFilter({ status: ['pending'] });
      });

      expect(result.current.filters.status).toEqual(['pending']);
    });

    it('should merge filters', () => {
      const { result } = renderHook(() => useTodoStore());

      act(() => {
        result.current.setFilter({ status: ['pending'] });
        result.current.setFilter({ priority: ['high'] });
      });

      expect(result.current.filters.status).toEqual(['pending']);
      expect(result.current.filters.priority).toEqual(['high']);
    });
  });

  describe('clearFilters', () => {
    it('should clear all filters', () => {
      const { result } = renderHook(() => useTodoStore());

      act(() => {
        result.current.setFilter({
          status: ['pending'],
          priority: ['high'],
          tags: ['work'],
        });
      });

      act(() => {
        result.current.clearFilters();
      });

      expect(result.current.filters).toEqual({});
    });
  });

  describe('getFilteredTodos', () => {
    let setupResult: any;

    beforeEach(() => {
      setupResult = renderHook(() => useTodoStore());
      act(() => {
        setupResult.result.current.addTodo({ title: 'Pending Low', priority: 'low' });
        setupResult.result.current.addTodo({ title: 'In Progress High', priority: 'high' });
      });

      const todoId = setupResult.result.current.todos[1].id;

      act(() => {
        setupResult.result.current.updateTodo(todoId, { status: 'in-progress' });
      });
    });

    it('should return all todos when no filter is set', () => {
      const { result } = renderHook(() => useTodoStore());
      const filtered = result.current.getFilteredTodos();
      expect(filtered).toHaveLength(2);
    });

    it('should filter by status', () => {
      const { result } = renderHook(() => useTodoStore());

      act(() => {
        result.current.setFilter({ status: ['pending'] });
      });

      const filtered = result.current.getFilteredTodos();
      expect(filtered).toHaveLength(1);
      expect(filtered[0].status).toBe('pending');
    });

    it('should filter by priority', () => {
      const { result } = renderHook(() => useTodoStore());

      act(() => {
        result.current.setFilter({ priority: ['high'] });
      });

      const filtered = result.current.getFilteredTodos();
      expect(filtered).toHaveLength(1);
      expect(filtered[0].priority).toBe('high');
    });
  });

  describe('getTodoStats', () => {
    it('should calculate statistics correctly', () => {
      const { result } = renderHook(() => useTodoStore());

      act(() => {
        result.current.addTodo({ title: 'Pending 1', priority: 'low' });
        result.current.addTodo({ title: 'Pending 2', priority: 'low' });
        result.current.addTodo({ title: 'To Complete', priority: 'medium' });
      });

      const todoId = result.current.todos[2].id;

      act(() => {
        result.current.toggleTodoStatus(todoId);
      });

      const stats = result.current.getTodoStats();
      expect(stats.total).toBe(3);
      expect(stats.pending).toBe(2);
      expect(stats.completed).toBe(1);
    });
  });
});
