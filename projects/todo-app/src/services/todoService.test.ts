import { describe, it, expect } from 'vitest';
import { TodoService } from './todoService';
import type { Todo } from '../types';

describe('TodoService', () => {
  const todoService = new TodoService();

  describe('createTodo', () => {
    it('should create a new todo with required fields', () => {
      const todo = todoService.createTodo({
        title: 'Test Todo',
        priority: 'medium',
      });

      expect(todo).toMatchObject({
        title: 'Test Todo',
        priority: 'medium',
        status: 'pending',
        tags: [],
      });
      expect(todo.id).toBeDefined();
      expect(todo.createdAt).toBeInstanceOf(Date);
      expect(todo.updatedAt).toBeInstanceOf(Date);
    });

    it('should create a todo with all fields', () => {
      const dueDate = new Date('2025-12-31');
      const todo = todoService.createTodo({
        title: 'Complete Todo',
        description: 'Test description',
        priority: 'high',
        dueDate,
        tags: ['work', 'urgent'],
      });

      expect(todo.title).toBe('Complete Todo');
      expect(todo.description).toBe('Test description');
      expect(todo.priority).toBe('high');
      expect(todo.dueDate).toEqual(dueDate);
      expect(todo.tags).toEqual(['work', 'urgent']);
    });

    it('should generate unique IDs', () => {
      const todo1 = todoService.createTodo({ title: 'Todo 1', priority: 'low' });
      const todo2 = todoService.createTodo({ title: 'Todo 2', priority: 'low' });

      expect(todo1.id).not.toBe(todo2.id);
    });
  });

  describe('validateTodo', () => {
    it('should validate a valid todo', () => {
      const todo = todoService.createTodo({
        title: 'Valid Todo',
        priority: 'medium',
      });

      const result = todoService.validateTodo(todo);
      expect(result.isValid).toBe(true);
      expect(result.errors).toEqual([]);
    });

    it('should reject empty title', () => {
      const todo = todoService.createTodo({
        title: '',
        priority: 'medium',
      });

      const result = todoService.validateTodo(todo);
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('Title is required');
    });

    it('should reject title longer than 200 characters', () => {
      const longTitle = 'a'.repeat(201);
      const todo = todoService.createTodo({
        title: longTitle,
        priority: 'medium',
      });

      const result = todoService.validateTodo(todo);
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('Title must be 200 characters or less');
    });

    it('should reject description longer than 1000 characters', () => {
      const longDescription = 'a'.repeat(1001);
      const todo = todoService.createTodo({
        title: 'Valid Title',
        description: longDescription,
        priority: 'medium',
      });

      const result = todoService.validateTodo(todo);
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('Description must be 1000 characters or less');
    });
  });

  describe('updateTodo', () => {
    it('should update todo fields', () => {
      const originalTodo = todoService.createTodo({
        title: 'Original Title',
        priority: 'low',
      });

      const updatedTodo = todoService.updateTodo(originalTodo, {
        title: 'Updated Title',
        priority: 'high',
        status: 'completed',
      });

      expect(updatedTodo.title).toBe('Updated Title');
      expect(updatedTodo.priority).toBe('high');
      expect(updatedTodo.status).toBe('completed');
      expect(updatedTodo.id).toBe(originalTodo.id);
      expect(updatedTodo.updatedAt.getTime()).toBeGreaterThanOrEqual(originalTodo.updatedAt.getTime());
    });

    it('should set completedAt when status changes to completed', () => {
      const todo = todoService.createTodo({
        title: 'Test Todo',
        priority: 'medium',
      });

      const completedTodo = todoService.updateTodo(todo, {
        status: 'completed',
      });

      expect(completedTodo.completedAt).toBeInstanceOf(Date);
    });

    it('should clear completedAt when status changes from completed', () => {
      const todo = todoService.createTodo({
        title: 'Test Todo',
        priority: 'medium',
      });

      const completedTodo = todoService.updateTodo(todo, {
        status: 'completed',
      });

      expect(completedTodo.completedAt).toBeInstanceOf(Date);

      const reopenedTodo = todoService.updateTodo(completedTodo, {
        status: 'pending',
      });

      expect(reopenedTodo.completedAt).toBeUndefined();
    });
  });

  describe('filterTodos', () => {
    const todos: Todo[] = [
      {
        id: '1',
        title: 'Pending Low Priority',
        status: 'pending',
        priority: 'low',
        tags: ['work'],
        createdAt: new Date('2025-01-01'),
        updatedAt: new Date('2025-01-01'),
      },
      {
        id: '2',
        title: 'In Progress High Priority',
        status: 'in-progress',
        priority: 'high',
        tags: ['urgent'],
        createdAt: new Date('2025-01-02'),
        updatedAt: new Date('2025-01-02'),
      },
      {
        id: '3',
        title: 'Completed Medium Priority',
        status: 'completed',
        priority: 'medium',
        tags: ['work', 'done'],
        createdAt: new Date('2025-01-03'),
        updatedAt: new Date('2025-01-03'),
        completedAt: new Date('2025-01-03'),
      },
    ];

    it('should filter by status', () => {
      const filtered = todoService.filterTodos(todos, {
        status: ['pending', 'in-progress'],
      });

      expect(filtered).toHaveLength(2);
      expect(filtered.map((t) => t.id)).toEqual(['1', '2']);
    });

    it('should filter by priority', () => {
      const filtered = todoService.filterTodos(todos, {
        priority: ['high'],
      });

      expect(filtered).toHaveLength(1);
      expect(filtered[0].id).toBe('2');
    });

    it('should filter by tags', () => {
      const filtered = todoService.filterTodos(todos, {
        tags: ['work'],
      });

      expect(filtered).toHaveLength(2);
      expect(filtered.map((t) => t.id)).toEqual(['1', '3']);
    });

    it('should filter by search query', () => {
      const filtered = todoService.filterTodos(todos, {
        searchQuery: 'High Priority',
      });

      expect(filtered).toHaveLength(1);
      expect(filtered[0].id).toBe('2');
    });

    it('should combine multiple filters', () => {
      const filtered = todoService.filterTodos(todos, {
        status: ['pending', 'completed'],
        tags: ['work'],
      });

      expect(filtered).toHaveLength(2);
      expect(filtered.map((t) => t.id)).toEqual(['1', '3']);
    });
  });

  describe('sortTodos', () => {
    const todos: Todo[] = [
      {
        id: '1',
        title: 'B Todo',
        status: 'pending',
        priority: 'low',
        tags: [],
        createdAt: new Date('2025-01-02'),
        updatedAt: new Date('2025-01-02'),
      },
      {
        id: '2',
        title: 'A Todo',
        status: 'in-progress',
        priority: 'high',
        tags: [],
        createdAt: new Date('2025-01-01'),
        updatedAt: new Date('2025-01-03'),
      },
      {
        id: '3',
        title: 'C Todo',
        status: 'completed',
        priority: 'medium',
        tags: [],
        createdAt: new Date('2025-01-03'),
        updatedAt: new Date('2025-01-01'),
      },
    ];

    it('should sort by title ascending', () => {
      const sorted = todoService.sortTodos(todos, {
        field: 'title',
        order: 'asc',
      });

      expect(sorted.map((t) => t.title)).toEqual(['A Todo', 'B Todo', 'C Todo']);
    });

    it('should sort by title descending', () => {
      const sorted = todoService.sortTodos(todos, {
        field: 'title',
        order: 'desc',
      });

      expect(sorted.map((t) => t.title)).toEqual(['C Todo', 'B Todo', 'A Todo']);
    });

    it('should sort by createdAt ascending', () => {
      const sorted = todoService.sortTodos(todos, {
        field: 'createdAt',
        order: 'asc',
      });

      expect(sorted.map((t) => t.id)).toEqual(['2', '1', '3']);
    });

    it('should sort by priority (high > medium > low)', () => {
      const sorted = todoService.sortTodos(todos, {
        field: 'priority',
        order: 'desc',
      });

      expect(sorted.map((t) => t.priority)).toEqual(['high', 'medium', 'low']);
    });
  });

  describe('calculateStats', () => {
    it('should calculate statistics correctly', () => {
      const todos: Todo[] = [
        {
          id: '1',
          title: 'Pending',
          status: 'pending',
          priority: 'low',
          tags: [],
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: '2',
          title: 'In Progress',
          status: 'in-progress',
          priority: 'high',
          tags: [],
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: '3',
          title: 'Completed',
          status: 'completed',
          priority: 'medium',
          tags: [],
          createdAt: new Date(),
          updatedAt: new Date(),
          completedAt: new Date(),
        },
        {
          id: '4',
          title: 'Overdue',
          status: 'pending',
          priority: 'high',
          dueDate: new Date('2020-01-01'),
          tags: [],
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ];

      const stats = todoService.calculateStats(todos);

      expect(stats.total).toBe(4);
      expect(stats.pending).toBe(2);
      expect(stats.inProgress).toBe(1);
      expect(stats.completed).toBe(1);
      expect(stats.overdue).toBe(1);
    });

    it('should handle empty array', () => {
      const stats = todoService.calculateStats([]);

      expect(stats).toEqual({
        total: 0,
        pending: 0,
        inProgress: 0,
        completed: 0,
        overdue: 0,
      });
    });
  });
});
