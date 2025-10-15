import React from 'react';
import type { Todo } from '../../types';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onDelete }) => {
  const priorityColors = {
    high: 'bg-priority-high',
    medium: 'bg-priority-medium',
    low: 'bg-priority-low',
  };

  const statusColors = {
    pending: 'border-status-pending',
    'in-progress': 'border-status-in-progress',
    completed: 'border-status-completed',
  };

  const isCompleted = todo.status === 'completed';
  const textStyle = isCompleted ? 'line-through text-gray-500' : 'text-gray-900';

  return (
    <div className={'bg-white rounded-lg shadow-sm p-4 border-l-4 ' + statusColors[todo.status] + ' hover:shadow-md transition-shadow'}>
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={isCompleted}
          onChange={() => onToggle(todo.id)}
          className="mt-1 w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
        />

        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h3 className={'font-medium ' + textStyle}>
              {todo.title}
            </h3>
            <span className={'px-2 py-1 text-xs font-semibold text-white rounded ' + priorityColors[todo.priority]}>
              {todo.priority}
            </span>
          </div>

          {todo.description && (
            <p className="mt-1 text-sm text-gray-600">{todo.description}</p>
          )}

          <div className="mt-2 flex items-center gap-4 text-xs text-gray-500">
            <span>{new Date(todo.createdAt).toLocaleDateString()}</span>
            {todo.tags.length > 0 && (
              <div className="flex gap-1">
                {todo.tags.map((tag) => (
                  <span key={tag} className="px-2 py-1 bg-gray-100 rounded">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        <button
          onClick={() => onDelete(todo.id)}
          className="text-red-600 hover:text-red-800 font-medium text-xl"
          aria-label="Delete todo"
        >
          ×
        </button>
      </div>
    </div>
  );
};
