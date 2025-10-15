import { Todo } from './todo';

/**
 * LocalStorage schema version for data migration
 */
export const STORAGE_VERSION = '1.0.0';

/**
 * LocalStorage key for app data
 */
export const STORAGE_KEY = 'todo-app-data';

/**
 * Application settings
 */
export interface AppSettings {
  theme: 'light' | 'dark';
  defaultView: 'list' | 'kanban';
  sortPreference: {
    field: 'createdAt' | 'updatedAt' | 'dueDate' | 'priority' | 'title';
    order: 'asc' | 'desc';
  };
}

/**
 * Complete storage schema
 */
export interface StorageSchema {
  version: string;
  todos: Todo[];
  settings: AppSettings;
  lastSync: string;
}

/**
 * Default application settings
 */
export const DEFAULT_SETTINGS: AppSettings = {
  theme: 'light',
  defaultView: 'list',
  sortPreference: {
    field: 'createdAt',
    order: 'desc',
  },
};
