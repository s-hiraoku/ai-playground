import type { Todo, StorageSchema } from '../types';

const STORAGE_KEY = 'todo-app-data';
const STORAGE_VERSION = '1.0.0';

export class StorageService {
  /**
   * Load todos from localStorage
   */
  loadTodos(): Todo[] {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (!data) {
        return [];
      }

      const schema: StorageSchema = JSON.parse(data);
      
      // Convert date strings back to Date objects
      return schema.todos.map((todo) => ({
        ...todo,
        createdAt: new Date(todo.createdAt),
        updatedAt: new Date(todo.updatedAt),
        dueDate: todo.dueDate ? new Date(todo.dueDate) : undefined,
        completedAt: todo.completedAt ? new Date(todo.completedAt) : undefined,
      }));
    } catch (error) {
      console.error('Failed to load todos from localStorage:', error);
      return [];
    }
  }

  /**
   * Save todos to localStorage
   */
  saveTodos(todos: Todo[]): void {
    try {
      const existingData = localStorage.getItem(STORAGE_KEY);
      let schema: StorageSchema;

      if (existingData) {
        schema = JSON.parse(existingData);
        schema.todos = todos;
        schema.lastSync = new Date().toISOString();
      } else {
        schema = {
          version: STORAGE_VERSION,
          todos,
          settings: {
            theme: 'light',
            defaultView: 'list',
            sortPreference: { field: 'createdAt', order: 'desc' },
          },
          lastSync: new Date().toISOString(),
        };
      }

      localStorage.setItem(STORAGE_KEY, JSON.stringify(schema));
    } catch (error) {
      console.error('Failed to save todos to localStorage:', error);
      throw error;
    }
  }

  /**
   * Clear all todos from localStorage
   */
  clearTodos(): void {
    localStorage.removeItem(STORAGE_KEY);
  }
}
