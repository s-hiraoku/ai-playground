import { describe, it, expect, beforeEach } from 'vitest';
import { StorageService } from './storageService';
import type { Todo, StorageSchema } from '../types';

describe('StorageService', () => {
  let storageService: StorageService;

  beforeEach(() => {
    localStorage.clear();
    storageService = new StorageService();
  });

  describe('loadTodos', () => {
    it('should return empty array when localStorage is empty', () => {
      const todos = storageService.loadTodos();
      expect(todos).toEqual([]);
    });

    it('should return todos from localStorage', () => {
      const mockTodos: Todo[] = [
        {
          id: '1',
          title: 'Test Todo',
          status: 'pending',
          priority: 'medium',
          createdAt: new Date(),
          updatedAt: new Date(),
          tags: [],
        },
      ];

      const schema: StorageSchema = {
        version: '1.0.0',
        todos: mockTodos,
        settings: {
          theme: 'light',
          defaultView: 'list',
          sortPreference: { field: 'createdAt', order: 'desc' },
        },
        lastSync: new Date().toISOString(),
      };

      localStorage.setItem('todo-app-data', JSON.stringify(schema));

      const todos = storageService.loadTodos();
      expect(todos).toHaveLength(1);
      expect(todos[0].title).toBe('Test Todo');
    });

    it('should handle corrupted data gracefully', () => {
      localStorage.setItem('todo-app-data', 'invalid json');
      const todos = storageService.loadTodos();
      expect(todos).toEqual([]);
    });
  });

  describe('saveTodos', () => {
    it('should save todos to localStorage', () => {
      const mockTodos: Todo[] = [
        {
          id: '1',
          title: 'Test Todo',
          status: 'pending',
          priority: 'medium',
          createdAt: new Date(),
          updatedAt: new Date(),
          tags: [],
        },
      ];

      storageService.saveTodos(mockTodos);

      const saved = localStorage.getItem('todo-app-data');
      expect(saved).not.toBeNull();

      const parsed: StorageSchema = JSON.parse(saved!);
      expect(parsed.todos).toHaveLength(1);
      expect(parsed.todos[0].title).toBe('Test Todo');
      expect(parsed.version).toBe('1.0.0');
    });

    it('should update existing data', () => {
      const initialTodos: Todo[] = [
        {
          id: '1',
          title: 'Initial Todo',
          status: 'pending',
          priority: 'low',
          createdAt: new Date(),
          updatedAt: new Date(),
          tags: [],
        },
      ];

      storageService.saveTodos(initialTodos);

      const updatedTodos: Todo[] = [
        {
          id: '1',
          title: 'Updated Todo',
          status: 'completed',
          priority: 'high',
          createdAt: new Date(),
          updatedAt: new Date(),
          tags: ['work'],
        },
      ];

      storageService.saveTodos(updatedTodos);

      const loaded = storageService.loadTodos();
      expect(loaded[0].title).toBe('Updated Todo');
      expect(loaded[0].status).toBe('completed');
    });
  });

  describe('clearTodos', () => {
    it('should clear all todos from localStorage', () => {
      const mockTodos: Todo[] = [
        {
          id: '1',
          title: 'Test Todo',
          status: 'pending',
          priority: 'medium',
          createdAt: new Date(),
          updatedAt: new Date(),
          tags: [],
        },
      ];

      storageService.saveTodos(mockTodos);
      expect(localStorage.getItem('todo-app-data')).not.toBeNull();

      storageService.clearTodos();
      expect(localStorage.getItem('todo-app-data')).toBeNull();
    });
  });
});
