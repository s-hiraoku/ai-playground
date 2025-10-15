import { create } from 'zustand';
import type { Todo, TodoFilter, TodoSort, TodoStats } from '../types';
import { TodoService } from '../services/todoService';
import { StorageService } from '../services/storageService';

interface CreateTodoInput {
  title: string;
  description?: string;
  priority: 'low' | 'medium' | 'high';
  dueDate?: Date;
  tags?: string[];
}

interface TodoStore {
  // State
  todos: Todo[];
  filters: TodoFilter;
  sort: TodoSort;

  // Actions - Todo operations
  addTodo: (input: CreateTodoInput) => void;
  updateTodo: (id: string, updates: Partial<Todo>) => void;
  deleteTodo: (id: string) => void;
  toggleTodoStatus: (id: string) => void;

  // Actions - Filter operations
  setFilter: (filter: Partial<TodoFilter>) => void;
  clearFilters: () => void;
  setSort: (sort: TodoSort) => void;

  // Computed values (Selectors)
  getFilteredTodos: () => Todo[];
  getTodoStats: () => TodoStats;
  getTodoById: (id: string) => Todo | undefined;

  // Utility
  clearAll: () => void;
}

const todoService = new TodoService();
const storageService = new StorageService();

export const useTodoStore = create<TodoStore>((set, get) => ({
  // Initial state
  todos: storageService.loadTodos(),
  filters: {},
  sort: { field: 'createdAt', order: 'desc' },

  // Todo operations
  addTodo: (input) => {
    const newTodo = todoService.createTodo(input);
    set((state) => {
      const updatedTodos = [...state.todos, newTodo];
      storageService.saveTodos(updatedTodos);
      return { todos: updatedTodos };
    });
  },

  updateTodo: (id, updates) => {
    set((state) => {
      const updatedTodos = state.todos.map((todo) =>
        todo.id === id ? todoService.updateTodo(todo, updates) : todo
      );
      storageService.saveTodos(updatedTodos);
      return { todos: updatedTodos };
    });
  },

  deleteTodo: (id) => {
    set((state) => {
      const updatedTodos = state.todos.filter((todo) => todo.id !== id);
      storageService.saveTodos(updatedTodos);
      return { todos: updatedTodos };
    });
  },

  toggleTodoStatus: (id) => {
    set((state) => {
      const updatedTodos = state.todos.map((todo) => {
        if (todo.id === id) {
          const newStatus = todo.status === 'completed' ? 'pending' : 'completed';
          return todoService.updateTodo(todo, { status: newStatus });
        }
        return todo;
      });
      storageService.saveTodos(updatedTodos);
      return { todos: updatedTodos };
    });
  },

  // Filter operations
  setFilter: (filter) => {
    set((state) => ({
      filters: { ...state.filters, ...filter },
    }));
  },

  clearFilters: () => {
    set({ filters: {} });
  },

  setSort: (sort) => {
    set({ sort });
  },

  // Selectors
  getFilteredTodos: () => {
    const state = get();
    const filtered = todoService.filterTodos(state.todos, state.filters);
    return todoService.sortTodos(filtered, state.sort);
  },

  getTodoStats: () => {
    const state = get();
    return todoService.calculateStats(state.todos);
  },

  getTodoById: (id) => {
    const state = get();
    return state.todos.find((todo) => todo.id === id);
  },

  // Utility
  clearAll: () => {
    set({ todos: [], filters: {}, sort: { field: 'createdAt', order: 'desc' } });
    storageService.clearTodos();
  },
}));
