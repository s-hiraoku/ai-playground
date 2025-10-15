import React from 'react';
import { useTodoStore } from '../../store/useTodoStore';
import { TodoItem } from './TodoItem';

export const TodoList: React.FC = () => {
  const getFilteredTodos = useTodoStore((state) => state.getFilteredTodos);
  const toggleTodoStatus = useTodoStore((state) => state.toggleTodoStatus);
  const deleteTodo = useTodoStore((state) => state.deleteTodo);

  const todos = getFilteredTodos();

  if (todos.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-8 text-center text-gray-500">
        <p className="text-lg">No todos yet. Create one to get started!</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={toggleTodoStatus}
          onDelete={deleteTodo}
        />
      ))}
    </div>
  );
};
