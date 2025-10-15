import React from 'react';
import { useTodoStore } from '../../store/useTodoStore';

export const TodoStats: React.FC = () => {
  const getTodoStats = useTodoStore((state) => state.getTodoStats);
  const stats = getTodoStats();

  return (
    <div className="bg-white rounded-lg shadow-sm p-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="text-center">
          <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
          <div className="text-sm text-gray-600">Total</div>
        </div>

        <div className="text-center">
          <div className="text-2xl font-bold text-status-pending">{stats.pending}</div>
          <div className="text-sm text-gray-600">Pending</div>
        </div>

        <div className="text-center">
          <div className="text-2xl font-bold text-status-in-progress">{stats.inProgress}</div>
          <div className="text-sm text-gray-600">In Progress</div>
        </div>

        <div className="text-center">
          <div className="text-2xl font-bold text-status-completed">{stats.completed}</div>
          <div className="text-sm text-gray-600">Completed</div>
        </div>
      </div>
    </div>
  );
};
