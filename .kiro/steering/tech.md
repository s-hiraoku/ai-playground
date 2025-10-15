# Technology Steering: Todo Application

## Technology Stack

### Frontend
- **Framework**: React 18+ with TypeScript
  - 理由: コンポーネントベースの開発、型安全性、豊富なエコシステム
- **Build Tool**: Vite
  - 理由: 高速な開発サーバー、最適化されたビルド
- **Styling**: CSS Modules or Tailwind CSS
  - 理由: スコープ化されたスタイル、保守性の向上

### State Management
- **Local State**: React Hooks (useState, useReducer)
- **Persistence**: localStorage API
  - 理由: シンプルなMVPに適した軽量なソリューション

### Development Tools
- **Package Manager**: npm or pnpm
- **Linting**: ESLint with TypeScript support
- **Formatting**: Prettier
- **Testing**: Vitest + React Testing Library
- **Git Hooks**: Husky + lint-staged

## Architecture Decisions

### Component Architecture
- **Atomic Design Pattern**
  - Atoms: Button, Input, Checkbox
  - Molecules: TodoItem, AddTodoForm
  - Organisms: TodoList, TodoApp
  - Pages: MainPage

### Data Flow
- **Unidirectional Data Flow**
  - State management through React hooks
  - Props down, events up pattern

### File Structure Pattern
```
src/
├── components/
│   ├── atoms/
│   ├── molecules/
│   └── organisms/
├── hooks/
│   └── useTodos.ts
├── types/
│   └── todo.ts
├── utils/
│   └── storage.ts
└── App.tsx
```

## Code Standards

### TypeScript
- Strict mode enabled
- Explicit return types for functions
- Interface over type for object definitions
- Avoid `any` type

### React
- Functional components only
- Custom hooks for reusable logic
- Props destructuring
- Proper key props for lists

### Naming Conventions
- Components: PascalCase (`TodoItem.tsx`)
- Hooks: camelCase with `use` prefix (`useTodos.ts`)
- Constants: UPPER_SNAKE_CASE
- Functions: camelCase
- Interfaces: PascalCase with `I` prefix optional

### Error Handling
- Try-catch for localStorage operations
- Graceful degradation if storage unavailable
- User-friendly error messages

## Performance Considerations
- Memoization for expensive computations (useMemo, useCallback)
- Lazy loading for future feature modules
- Debouncing for search/filter inputs
- Virtual scrolling for large lists (future enhancement)

## Testing Strategy
- **Unit Tests**: Utility functions, custom hooks
- **Component Tests**: User interactions, state changes
- **Coverage Target**: 80%+ for critical paths

## Browser Support
- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)

## Future Technical Considerations
- Backend API integration (REST or GraphQL)
- Authentication system
- Real-time sync across devices
- Offline-first architecture with service workers
- Database migration from localStorage
