import React from 'react';
import { useTodoStore } from '../../store/useTodoStore';
import type { TodoStatus, TodoPriority } from '../../types';

export const FilterPanel: React.FC = () => {
  const filters = useTodoStore((state) => state.filters);
  const setFilter = useTodoStore((state) => state.setFilter);
  const clearFilters = useTodoStore((state) => state.clearFilters);

  const toggleStatusFilter = (status: TodoStatus) => {
    const currentStatuses = filters.status || [];
    const newStatuses = currentStatuses.includes(status)
      ? currentStatuses.filter((s) => s !== status)
      : [...currentStatuses, status];

    setFilter({ status: newStatuses.length > 0 ? newStatuses : undefined });
  };

  const togglePriorityFilter = (priority: TodoPriority) => {
    const currentPriorities = filters.priority || [];
    const newPriorities = currentPriorities.includes(priority)
      ? currentPriorities.filter((p) => p !== priority)
      : [...currentPriorities, priority];

    setFilter({ priority: newPriorities.length > 0 ? newPriorities : undefined });
  };

  const hasActiveFilters = Object.keys(filters).length > 0;

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="text-sm text-blue-600 hover:text-blue-800"
          >
            Clear
          </button>
        )}
      </div>

      <div className="space-y-6">
        {/* Status Filters */}
        <div>
          <h3 className="text-sm font-medium text-gray-700 mb-2">Status</h3>
          <div className="space-y-2">
            {(['pending', 'in-progress', 'completed'] as TodoStatus[]).map((status) => (
              <label key={status} className="flex items-center">
                <input
                  type="checkbox"
                  checked={filters.status?.includes(status) || false}
                  onChange={() => toggleStatusFilter(status)}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="ml-2 text-sm text-gray-700 capitalize">
                  {status.replace('-', ' ')}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Priority Filters */}
        <div>
          <h3 className="text-sm font-medium text-gray-700 mb-2">Priority</h3>
          <div className="space-y-2">
            {(['high', 'medium', 'low'] as TodoPriority[]).map((priority) => (
              <label key={priority} className="flex items-center">
                <input
                  type="checkbox"
                  checked={filters.priority?.includes(priority) || false}
                  onChange={() => togglePriorityFilter(priority)}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="ml-2 text-sm text-gray-700 capitalize">{priority}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
