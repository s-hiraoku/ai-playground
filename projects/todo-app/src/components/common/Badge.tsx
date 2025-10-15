import React from 'react';
import { TodoPriority, TodoStatus } from '../../types';

interface BadgeProps {
  type: 'priority' | 'status';
  value: TodoPriority | TodoStatus;
}

export const Badge: React.FC<BadgeProps> = ({ type, value }) => {
  const priorityColors = {
    high: 'bg-red-100 text-red-800',
    medium: 'bg-yellow-100 text-yellow-800',
    low: 'bg-green-100 text-green-800',
  };

  const statusColors = {
    pending: 'bg-gray-100 text-gray-800',
    'in-progress': 'bg-blue-100 text-blue-800',
    completed: 'bg-green-100 text-green-800',
  };

  const colors = type === 'priority' ? priorityColors : statusColors;
  const colorClass = colors[value as keyof typeof colors];

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colorClass}`}
    >
      {value}
    </span>
  );
};
