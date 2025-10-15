/**
 * Todo Status Types
 */
export type TodoStatus = 'pending' | 'in-progress' | 'completed';

/**
 * Todo Priority Types
 */
export type TodoPriority = 'low' | 'medium' | 'high';

/**
 * Todo Interface
 */
export interface Todo {
  id: string;
  title: string;
  description?: string;
  status: TodoStatus;
  priority: TodoPriority;
  dueDate?: Date;
  createdAt: Date;
  updatedAt: Date;
  tags: string[];
  completedAt?: Date;
}

/**
 * Filter Options Interface
 */
export interface TodoFilter {
  status?: TodoStatus[];
  priority?: TodoPriority[];
  tags?: string[];
  searchQuery?: string;
  dueDateFrom?: Date;
  dueDateTo?: Date;
}

/**
 * Sort Configuration Interface
 */
export interface TodoSort {
  field: 'createdAt' | 'updatedAt' | 'dueDate' | 'priority' | 'title';
  order: 'asc' | 'desc';
}

/**
 * Statistics Interface
 */
export interface TodoStats {
  total: number;
  pending: number;
  inProgress: number;
  completed: number;
  overdue: number;
}

/**
 * Storage Schema Interface
 */
export interface StorageSchema {
  version: string;
  todos: Todo[];
  settings: {
    theme: 'light' | 'dark';
    defaultView: 'list' | 'kanban';
    sortPreference: TodoSort;
  };
  lastSync: string;
}
