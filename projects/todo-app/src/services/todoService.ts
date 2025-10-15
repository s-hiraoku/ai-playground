import { v4 as uuidv4 } from 'uuid';
import type { Todo, TodoFilter, TodoSort, TodoStats, TodoPriority } from '../types';

interface CreateTodoInput {
  title: string;
  description?: string;
  priority: TodoPriority;
  dueDate?: Date;
  tags?: string[];
}

interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

export class TodoService {
  /**
   * Create a new todo
   */
  createTodo(input: CreateTodoInput): Todo {
    const now = new Date();

    return {
      id: uuidv4(),
      title: input.title,
      description: input.description,
      status: 'pending',
      priority: input.priority,
      dueDate: input.dueDate,
      tags: input.tags || [],
      createdAt: now,
      updatedAt: now,
    };
  }

  /**
   * Validate a todo
   */
  validateTodo(todo: Todo): ValidationResult {
    const errors: string[] = [];

    if (!todo.title || todo.title.trim() === '') {
      errors.push('Title is required');
    }

    if (todo.title && todo.title.length > 200) {
      errors.push('Title must be 200 characters or less');
    }

    if (todo.description && todo.description.length > 1000) {
      errors.push('Description must be 1000 characters or less');
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  }

  /**
   * Update a todo
   */
  updateTodo(todo: Todo, updates: Partial<Todo>): Todo {
    const now = new Date();
    const updatedTodo: Todo = {
      ...todo,
      ...updates,
      updatedAt: now,
    };

    // Set completedAt when status changes to completed
    if (updates.status === 'completed' && todo.status !== 'completed') {
      updatedTodo.completedAt = now;
    }

    // Clear completedAt when status changes from completed
    if (updates.status && updates.status !== 'completed' && todo.status === 'completed') {
      updatedTodo.completedAt = undefined;
    }

    return updatedTodo;
  }

  /**
   * Filter todos based on criteria
   */
  filterTodos(todos: Todo[], filter: TodoFilter): Todo[] {
    return todos.filter((todo) => {
      // Filter by status
      if (filter.status && filter.status.length > 0) {
        if (!filter.status.includes(todo.status)) {
          return false;
        }
      }

      // Filter by priority
      if (filter.priority && filter.priority.length > 0) {
        if (!filter.priority.includes(todo.priority)) {
          return false;
        }
      }

      // Filter by tags
      if (filter.tags && filter.tags.length > 0) {
        const hasMatchingTag = filter.tags.some((tag) => todo.tags.includes(tag));
        if (!hasMatchingTag) {
          return false;
        }
      }

      // Filter by search query
      if (filter.searchQuery) {
        const query = filter.searchQuery.toLowerCase();
        const titleMatch = todo.title.toLowerCase().includes(query);
        const descriptionMatch = todo.description?.toLowerCase().includes(query);
        if (!titleMatch && !descriptionMatch) {
          return false;
        }
      }

      return true;
    });
  }

  /**
   * Sort todos
   */
  sortTodos(todos: Todo[], sort: TodoSort): Todo[] {
    const sorted = [...todos];

    sorted.sort((a, b) => {
      let comparison = 0;

      switch (sort.field) {
        case 'title':
          comparison = a.title.localeCompare(b.title);
          break;
        case 'createdAt':
          comparison = a.createdAt.getTime() - b.createdAt.getTime();
          break;
        case 'updatedAt':
          comparison = a.updatedAt.getTime() - b.updatedAt.getTime();
          break;
        case 'dueDate':
          if (!a.dueDate && !b.dueDate) comparison = 0;
          else if (!a.dueDate) comparison = 1;
          else if (!b.dueDate) comparison = -1;
          else comparison = a.dueDate.getTime() - b.dueDate.getTime();
          break;
        case 'priority':
          const priorityOrder: Record<TodoPriority, number> = {
            high: 3,
            medium: 2,
            low: 1,
          };
          comparison = priorityOrder[a.priority] - priorityOrder[b.priority];
          break;
      }

      return sort.order === 'asc' ? comparison : -comparison;
    });

    return sorted;
  }

  /**
   * Calculate statistics
   */
  calculateStats(todos: Todo[]): TodoStats {
    const now = new Date();

    return {
      total: todos.length,
      pending: todos.filter((t) => t.status === 'pending').length,
      inProgress: todos.filter((t) => t.status === 'in-progress').length,
      completed: todos.filter((t) => t.status === 'completed').length,
      overdue: todos.filter(
        (t) => t.dueDate && t.status !== 'completed' && t.dueDate < now
      ).length,
    };
  }
}
