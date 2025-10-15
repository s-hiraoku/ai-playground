import { TodoList } from './components/todo/TodoList';
import { TodoForm } from './components/todo/TodoForm';
import { TodoStats } from './components/todo/TodoStats';
import { FilterPanel } from './components/filters/FilterPanel';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Todo App</h1>
          <TodoStats />
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <aside className="lg:col-span-1">
            <FilterPanel />
          </aside>

          <main className="lg:col-span-3">
            <TodoForm />
            <TodoList />
          </main>
        </div>
      </div>
    </div>
  );
}

export default App;
