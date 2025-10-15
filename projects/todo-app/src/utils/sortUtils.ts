import { Todo, TodoSort } from '../types';

/**
 * Priority order for sorting
 */
const PRIORITY_ORDER = {
  high: 3,
  medium: 2,
  low: 1,
};

/**
 * Sorts todos based on the provided sort configuration
 */
export function sortTodos(todos: Todo[], sort: TodoSort): Todo[] {
  const sorted = [...todos];

  sorted.sort((a, b) => {
    let comparison = 0;

    switch (sort.field) {
      case 'title':
        comparison = a.title.localeCompare(b.title);
        break;

      case 'priority':
        comparison = PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
        break;

      case 'createdAt':
        comparison = a.createdAt.getTime() - b.createdAt.getTime();
        break;

      case 'updatedAt':
        comparison = a.updatedAt.getTime() - b.updatedAt.getTime();
        break;

      case 'dueDate': {
        const aDate = a.dueDate?.getTime() ?? Infinity;
        const bDate = b.dueDate?.getTime() ?? Infinity;
        comparison = aDate - bDate;
        break;
      }
    }

    return sort.order === 'asc' ? comparison : -comparison;
  });

  return sorted;
}
