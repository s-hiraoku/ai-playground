import { Todo, TodoFilter } from '../types';

/**
 * Filters todos based on the provided filter criteria
 */
export function filterTodos(todos: Todo[], filter: TodoFilter): Todo[] {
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

    // Filter by search query (searches in title and description)
    if (filter.searchQuery && filter.searchQuery.trim().length > 0) {
      const query = filter.searchQuery.toLowerCase();
      const titleMatch = todo.title.toLowerCase().includes(query);
      const descriptionMatch = todo.description?.toLowerCase().includes(query);

      if (!titleMatch && !descriptionMatch) {
        return false;
      }
    }

    // Filter by due date range
    if (filter.dueDateFrom || filter.dueDateTo) {
      if (!todo.dueDate) {
        return false;
      }

      const dueDate = new Date(todo.dueDate);

      if (filter.dueDateFrom && dueDate < filter.dueDateFrom) {
        return false;
      }

      if (filter.dueDateTo && dueDate > filter.dueDateTo) {
        return false;
      }
    }

    return true;
  });
}

/**
 * Gets unique tags from todos
 */
export function getUniqueTags(todos: Todo[]): string[] {
  const tagSet = new Set<string>();

  todos.forEach((todo) => {
    todo.tags.forEach((tag) => tagSet.add(tag));
  });

  return Array.from(tagSet).sort();
}
