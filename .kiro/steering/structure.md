# Structure Steering: Todo Application

## Project Structure

```
ai-playground/
├── .kiro/
│   ├── steering/          # プロジェクト全体のガイドライン
│   │   ├── product.md
│   │   ├── tech.md
│   │   └── structure.md
│   └── specs/             # 機能仕様書
│       └── todo-app/
│           ├── requirements.md
│           ├── design.md
│           └── tasks.md
├── todo-app/              # Todoアプリケーション本体
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── atoms/
│   │   │   │   ├── Button.tsx
│   │   │   │   ├── Input.tsx
│   │   │   │   └── Checkbox.tsx
│   │   │   ├── molecules/
│   │   │   │   ├── TodoItem.tsx
│   │   │   │   └── AddTodoForm.tsx
│   │   │   └── organisms/
│   │   │       ├── TodoList.tsx
│   │   │       └── TodoApp.tsx
│   │   ├── hooks/
│   │   │   └── useTodos.ts
│   │   ├── types/
│   │   │   └── todo.ts
│   │   ├── utils/
│   │   │   └── storage.ts
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   ├── tests/
│   │   ├── unit/
│   │   └── components/
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   └── .eslintrc.js
└── .claude/
    └── commands/

```

## File Organization Rules

### Component Files
- **Location**: `src/components/[atomic-level]/`
- **Naming**: PascalCase, match component name
- **Structure**: One component per file
- **Co-location**: Component-specific styles in same directory

```typescript
// src/components/molecules/TodoItem.tsx
import { FC } from 'react';
import { Todo } from '../../types/todo';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export const TodoItem: FC<TodoItemProps> = ({ todo, onToggle, onDelete }) => {
  // Implementation
};
```

### Type Definitions
- **Location**: `src/types/`
- **Naming**: camelCase with `.ts` extension
- **Exports**: Named exports preferred

```typescript
// src/types/todo.ts
export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  createdAt: Date;
}

export type TodoStatus = 'all' | 'active' | 'completed';
```

### Custom Hooks
- **Location**: `src/hooks/`
- **Naming**: camelCase starting with `use`
- **Pattern**: Return array or object based on complexity

```typescript
// src/hooks/useTodos.ts
export const useTodos = () => {
  const [todos, setTodos] = useState<Todo[]>([]);

  // Hook logic

  return {
    todos,
    addTodo,
    toggleTodo,
    deleteTodo,
  };
};
```

### Utility Functions
- **Location**: `src/utils/`
- **Naming**: camelCase, descriptive function names
- **Pure Functions**: No side effects when possible

```typescript
// src/utils/storage.ts
export const saveTodos = (todos: Todo[]): void => {
  try {
    localStorage.setItem('todos', JSON.stringify(todos));
  } catch (error) {
    console.error('Failed to save todos:', error);
  }
};

export const loadTodos = (): Todo[] => {
  try {
    const stored = localStorage.getItem('todos');
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Failed to load todos:', error);
    return [];
  }
};
```

### Test Files
- **Location**: `tests/` directory or co-located with source
- **Naming**: `[filename].test.ts` or `[filename].spec.ts`
- **Structure**: Describe blocks for organization

```typescript
// tests/components/TodoItem.test.tsx
import { render, screen } from '@testing-library/react';
import { TodoItem } from '../../src/components/molecules/TodoItem';

describe('TodoItem', () => {
  it('renders todo title', () => {
    // Test implementation
  });
});
```

## Code Organization Patterns

### Import Order
1. External libraries (React, third-party)
2. Internal modules (components, hooks)
3. Types and interfaces
4. Styles
5. Assets

```typescript
// Good example
import { FC, useState } from 'react';
import { TodoList } from './components/organisms/TodoList';
import { useTodos } from './hooks/useTodos';
import { Todo } from './types/todo';
import './App.css';
```

### Barrel Exports
- Use `index.ts` for exporting multiple related items
- Simplify imports from complex directories

```typescript
// src/components/atoms/index.ts
export { Button } from './Button';
export { Input } from './Input';
export { Checkbox } from './Checkbox';
```

### Constants
- **Location**: Separate `constants.ts` file or top of relevant module
- **Naming**: UPPER_SNAKE_CASE

```typescript
// src/constants.ts
export const STORAGE_KEY = 'todo-app-data';
export const MAX_TITLE_LENGTH = 100;
```

## Documentation Standards

### Component Documentation
- JSDoc comments for public APIs
- Props interface documentation
- Usage examples for complex components

### README Files
- Project root: Setup and overview
- Feature directories: Feature-specific documentation (if complex)

### Inline Comments
- Explain "why" not "what"
- Complex logic and business rules
- Temporary workarounds with TODO/FIXME tags

## Version Control Patterns

### Commit Messages
- Format: `type(scope): description`
- Types: feat, fix, docs, style, refactor, test, chore
- Example: `feat(todos): add delete functionality`

### Branch Strategy
- `main`: Production-ready code
- `develop`: Integration branch
- `feature/[name]`: New features
- `fix/[name]`: Bug fixes

## Build and Deployment
- **Development**: `npm run dev`
- **Build**: `npm run build`
- **Test**: `npm run test`
- **Lint**: `npm run lint`
- **Output**: `dist/` directory (gitignored)
