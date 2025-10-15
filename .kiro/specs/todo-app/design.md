# Todo App - Technical Design Document

## 1. アーキテクチャ概要

### 1.1 システムアーキテクチャ
```
┌─────────────────────────────────────────┐
│         Presentation Layer              │
│  ┌──────────┐  ┌──────────┐            │
│  │  React   │  │  Zustand │            │
│  │Components│  │  Store   │            │
│  └──────────┘  └──────────┘            │
└─────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────┐
│         Business Logic Layer            │
│  ┌──────────────────────────────┐      │
│  │   Custom Hooks & Services     │      │
│  └──────────────────────────────┘      │
└─────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────┐
│         Data Persistence Layer          │
│  ┌──────────────────────────────┐      │
│  │      LocalStorage API         │      │
│  └──────────────────────────────┘      │
└─────────────────────────────────────────┘
```

### 1.2 技術スタック
- **Frontend Framework**: React 18+ with TypeScript
- **State Management**: Zustand (軽量で使いやすい)
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **Data Persistence**: LocalStorage
- **Testing**: Vitest + React Testing Library
- **Type Safety**: TypeScript 5.0+

### 1.3 設計原則
- **Single Responsibility**: 各コンポーネントは単一の責任を持つ
- **Immutability**: State更新は常にimmutableに行う
- **Component Composition**: 小さな再利用可能なコンポーネントを組み合わせる
- **Type Safety First**: 全てのデータに型定義を付与
- **Performance**: 不要な再レンダリングを避ける (useMemo, useCallback)

## 2. データモデル設計

### 2.1 型定義

```typescript
// types/todo.ts

export type TodoStatus = 'pending' | 'in-progress' | 'completed';

export type TodoPriority = 'low' | 'medium' | 'high';

export interface Todo {
  id: string;                    // UUID v4
  title: string;                 // 1-200文字
  description?: string;          // 0-1000文字
  status: TodoStatus;
  priority: TodoPriority;
  dueDate?: Date;               // 期限
  createdAt: Date;
  updatedAt: Date;
  tags: string[];               // タグの配列
  completedAt?: Date;           // 完了日時
}

export interface TodoFilter {
  status?: TodoStatus[];
  priority?: TodoPriority[];
  tags?: string[];
  searchQuery?: string;
  dueDateFrom?: Date;
  dueDateTo?: Date;
}

export interface TodoSort {
  field: 'createdAt' | 'updatedAt' | 'dueDate' | 'priority' | 'title';
  order: 'asc' | 'desc';
}

export interface TodoStats {
  total: number;
  pending: number;
  inProgress: number;
  completed: number;
  overdue: number;
}
```

### 2.2 LocalStorage Schema

```typescript
// LocalStorage Key: 'todo-app-data'
interface StorageSchema {
  version: string;              // データスキーマバージョン (例: "1.0.0")
  todos: Todo[];
  settings: {
    theme: 'light' | 'dark';
    defaultView: 'list' | 'kanban';
    sortPreference: TodoSort;
  };
  lastSync: string;             // ISO 8601形式のタイムスタンプ
}
```

## 3. コンポーネント設計

### 3.1 コンポーネント構造

```
src/
├── components/
│   ├── layout/
│   │   ├── AppLayout.tsx          # アプリ全体のレイアウト
│   │   ├── Header.tsx             # ヘッダー (タイトル、統計)
│   │   └── Sidebar.tsx            # サイドバー (フィルター、設定)
│   │
│   ├── todo/
│   │   ├── TodoList.tsx           # Todoリストコンテナ
│   │   ├── TodoItem.tsx           # 個別のTodoアイテム
│   │   ├── TodoForm.tsx           # Todo作成・編集フォーム
│   │   ├── TodoDetail.tsx         # Todo詳細ビュー
│   │   ├── TodoStats.tsx          # 統計情報表示
│   │   └── TodoKanban.tsx         # カンバンビュー
│   │
│   ├── filters/
│   │   ├── FilterPanel.tsx        # フィルターパネル
│   │   ├── StatusFilter.tsx       # ステータスフィルター
│   │   ├── PriorityFilter.tsx     # 優先度フィルター
│   │   ├── TagFilter.tsx          # タグフィルター
│   │   └── SearchBox.tsx          # 検索ボックス
│   │
│   ├── common/
│   │   ├── Button.tsx             # 汎用ボタン
│   │   ├── Input.tsx              # 汎用入力フィールド
│   │   ├── Select.tsx             # 汎用セレクト
│   │   ├── Modal.tsx              # 汎用モーダル
│   │   ├── Badge.tsx              # バッジ (ステータス、優先度)
│   │   └── EmptyState.tsx         # 空状態表示
│   │
│   └── icons/
│       └── index.tsx              # アイコンコンポーネント
│
├── store/
│   ├── useTodoStore.ts           # Zustand store
│   └── slices/
│       ├── todoSlice.ts          # Todo関連のstate
│       ├── filterSlice.ts        # フィルター関連のstate
│       └── uiSlice.ts            # UI状態 (モーダル表示等)
│
├── hooks/
│   ├── useTodos.ts               # Todo操作のhook
│   ├── useFilters.ts             # フィルター操作のhook
│   ├── useLocalStorage.ts        # LocalStorage操作のhook
│   └── useDebounce.ts            # デバウンス処理
│
├── services/
│   ├── todoService.ts            # Todoビジネスロジック
│   ├── storageService.ts         # LocalStorage操作
│   └── validationService.ts      # バリデーション
│
├── utils/
│   ├── dateUtils.ts              # 日付操作ユーティリティ
│   ├── sortUtils.ts              # ソートユーティリティ
│   └── filterUtils.ts            # フィルタリングユーティリティ
│
└── types/
    ├── todo.ts                   # Todoの型定義
    └── index.ts                  # 型のエクスポート
```

### 3.2 主要コンポーネント詳細

#### 3.2.1 TodoList Component

```typescript
// components/todo/TodoList.tsx

interface TodoListProps {
  view: 'list' | 'kanban';
}

// 責任:
// - フィルタリングされたTodoの表示
// - ソート順の適用
// - 空状態の処理
// - ビュー切り替え (リスト/カンバン)

// 使用するHooks:
// - useTodos() - Todoデータ取得
// - useFilters() - フィルター適用
```

#### 3.2.2 TodoItem Component

```typescript
// components/todo/TodoItem.tsx

interface TodoItemProps {
  todo: Todo;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: TodoStatus) => void;
}

// 責任:
// - 個別Todoの表示
// - ステータス変更のクイックアクション
// - 優先度、期限の視覚的表示
// - 編集・削除アクション

// 機能:
// - チェックボックスでステータス変更
// - 期限切れの視覚的警告
// - 優先度によるカラーコーディング
```

#### 3.2.3 TodoForm Component

```typescript
// components/todo/TodoForm.tsx

interface TodoFormProps {
  mode: 'create' | 'edit';
  initialData?: Todo;
  onSubmit: (data: Omit<Todo, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onCancel: () => void;
}

// 責任:
// - Todo作成・編集フォーム
// - リアルタイムバリデーション
// - タグの追加・削除
// - 期限選択 (日付ピッカー)

// バリデーション:
// - タイトル: 必須、1-200文字
// - 説明: オプション、最大1000文字
// - 期限: 過去日付は警告表示
```

#### 3.2.4 FilterPanel Component

```typescript
// components/filters/FilterPanel.tsx

// 責任:
// - 全てのフィルターオプションの表示
// - フィルターのクリア機能
// - アクティブなフィルター数の表示

// 含まれるフィルター:
// - ステータスフィルター (複数選択)
// - 優先度フィルター (複数選択)
// - タグフィルター (複数選択)
// - 検索ボックス (タイトル・説明)
// - 期限範囲フィルター
```

## 4. 状態管理設計

### 4.1 Zustand Store構造

```typescript
// store/useTodoStore.ts

interface TodoStore {
  // State
  todos: Todo[];
  filters: TodoFilter;
  sort: TodoSort;
  ui: {
    isModalOpen: boolean;
    modalMode: 'create' | 'edit' | null;
    selectedTodoId: string | null;
    view: 'list' | 'kanban';
  };

  // Actions - Todo操作
  addTodo: (todo: Omit<Todo, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateTodo: (id: string, updates: Partial<Todo>) => void;
  deleteTodo: (id: string) => void;
  toggleTodoStatus: (id: string) => void;

  // Actions - フィルター操作
  setFilter: (filter: Partial<TodoFilter>) => void;
  clearFilters: () => void;
  setSort: (sort: TodoSort) => void;

  // Actions - UI操作
  openModal: (mode: 'create' | 'edit', todoId?: string) => void;
  closeModal: () => void;
  setView: (view: 'list' | 'kanban') => void;

  // Computed Values (Selectors)
  getFilteredTodos: () => Todo[];
  getTodoStats: () => TodoStats;
  getTodoById: (id: string) => Todo | undefined;
  getAvailableTags: () => string[];
}
```

### 4.2 データフロー

```
User Action
    ↓
Component Event Handler
    ↓
Zustand Action
    ↓
State Update (immutable)
    ↓
LocalStorage Sync
    ↓
Component Re-render
```

### 4.3 LocalStorage同期戦略

```typescript
// services/storageService.ts

// 戦略:
// - Zustand middlewareでstate変更を監視
// - debounce (500ms) でLocalStorageに書き込み
// - アプリ起動時にLocalStorageから復元
// - エラーハンドリング (quota超過、無効なデータ)

// 実装:
const storageMiddleware = (config) => (set, get, api) => {
  const savedState = loadFromStorage();

  // 初期化時にLocalStorageから復元
  if (savedState) {
    set({ ...savedState });
  }

  // State変更をLocalStorageに同期
  api.subscribe(
    debounce((state) => {
      saveToStorage(state);
    }, 500)
  );

  return config(set, get, api);
};
```

## 5. UI/UX設計

### 5.1 レイアウト構成

```
┌─────────────────────────────────────────────────────┐
│  Header                                              │
│  [Todo App] [Stats: 10 Total, 3 Pending, 2 Done]   │
└─────────────────────────────────────────────────────┘
┌──────────┬──────────────────────────────────────────┐
│          │  Main Content Area                       │
│ Filter   │  ┌────────────────────────────────────┐ │
│ Panel    │  │ [+ New Todo]  [List] [Kanban]     │ │
│          │  └────────────────────────────────────┘ │
│ Status   │                                          │
│ □ Pending│  ┌────────────────────────────────────┐ │
│ □ In Prog│  │ ☐ Buy groceries          [HIGH]    │ │
│ ☑ Done   │  │   Due: Today              [Edit]    │ │
│          │  └────────────────────────────────────┘ │
│ Priority │  ┌────────────────────────────────────┐ │
│ □ High   │  │ ☑ Review PR                [LOW]   │ │
│ □ Medium │  │   Completed: 2hrs ago     [Edit]    │ │
│ □ Low    │  └────────────────────────────────────┘ │
│          │                                          │
│ Tags     │  ... more todos ...                     │
│ □ Work   │                                          │
│ □ Personal                                         │
│          │                                          │
│ [Clear]  │                                          │
└──────────┴──────────────────────────────────────────┘
```

### 5.2 カラースキーマ

```typescript
// Tailwind CSS カスタムカラー

const colors = {
  // Priority colors
  priority: {
    high: 'red-500',      // #EF4444
    medium: 'yellow-500', // #EAB308
    low: 'green-500',     // #22C55E
  },

  // Status colors
  status: {
    pending: 'gray-400',     // #9CA3AF
    inProgress: 'blue-500',  // #3B82F6
    completed: 'green-500',  // #22C55E
  },

  // UI elements
  background: 'gray-50',     // #F9FAFB
  surface: 'white',          // #FFFFFF
  border: 'gray-200',        // #E5E7EB
  text: {
    primary: 'gray-900',     // #111827
    secondary: 'gray-600',   // #4B5563
    disabled: 'gray-400',    // #9CA3AF
  },
};
```

### 5.3 インタラクションパターン

#### 5.3.1 Todo作成フロー
```
1. [+ New Todo] ボタンクリック
   ↓
2. モーダルでフォーム表示
   ↓
3. リアルタイムバリデーション
   ↓
4. [Save] クリック
   ↓
5. モーダル閉じる + リストに追加
   ↓
6. 成功通知 (Toast)
```

#### 5.3.2 ステータス変更フロー
```
方法1: チェックボックス
- クリックでpending ↔ completed切り替え

方法2: ドラッグ&ドロップ (カンバンビュー)
- カード を別の列にドラッグ

方法3: 編集フォーム
- ステータスドロップダウンで選択
```

#### 5.3.3 フィルタリングフロー
```
1. フィルターパネルでオプション選択
   ↓
2. リアルタイムでリスト更新 (debounce 300ms)
   ↓
3. アクティブフィルター数をバッジ表示
   ↓
4. [Clear Filters] で全解除
```

### 5.4 レスポンシブ対応

```typescript
// Breakpoints (Tailwind CSS)
const breakpoints = {
  sm: '640px',   // モバイル (縦)
  md: '768px',   // タブレット
  lg: '1024px',  // デスクトップ
  xl: '1280px',  // 大画面
};

// レスポンシブ戦略:
// - モバイル: フィルターパネルを折りたたみメニューに
// - タブレット: サイドバーを狭く、メインコンテンツを広く
// - デスクトップ: フルレイアウト表示
```

### 5.5 アクセシビリティ

- **キーボードナビゲーション**: Tab, Enter, Escapeキーのサポート
- **ARIA属性**: role, aria-label, aria-describedby
- **フォーカス管理**: モーダル開閉時の適切なフォーカス移動
- **カラーコントラスト**: WCAG AA準拠 (4.5:1以上)
- **スクリーンリーダー対応**: 意味のある代替テキスト

## 6. パフォーマンス最適化

### 6.1 最適化戦略

```typescript
// 1. メモ化
// - TodoListのフィルタリング結果をuseMemoでキャッシュ
const filteredTodos = useMemo(() => {
  return filterTodos(todos, filters);
}, [todos, filters]);

// 2. コールバック最適化
// - 子コンポーネントに渡すコールバックをuseCallbackでメモ化
const handleDelete = useCallback((id: string) => {
  deleteTodo(id);
}, [deleteTodo]);

// 3. コンポーネント分割
// - 大きなリストは仮想スクロール検討 (react-window)
// - 100件以上のTodoがある場合のみ適用

// 4. 遅延ロード
// - TodoDetailモーダルはReact.lazyで遅延ロード

// 5. デバウンス
// - 検索入力は300msデバウンス
// - LocalStorage書き込みは500msデバウンス
```

### 6.2 バンドルサイズ最適化

```typescript
// - Tree shaking有効化
// - Date処理はdate-fns (軽量) を使用、全体をインポートしない
import { format, isAfter } from 'date-fns';

// - アイコンライブラリは必要なものだけインポート
import { CheckIcon, TrashIcon } from '@heroicons/react/24/outline';

// 目標バンドルサイズ: < 200KB (gzipped)
```

## 7. エラーハンドリング

### 7.1 エラーケース

```typescript
// 1. LocalStorage Quota超過
try {
  localStorage.setItem(key, value);
} catch (error) {
  if (error.name === 'QuotaExceededError') {
    // ユーザーに通知: "ストレージが一杯です"
    // 古いデータの削除を提案
  }
}

// 2. 無効なデータ形式
try {
  const data = JSON.parse(localStorage.getItem(key));
  // バリデーション
  if (!isValidSchema(data)) {
    throw new Error('Invalid data schema');
  }
} catch (error) {
  // デフォルト値で初期化
  // ユーザーに通知: "データを初期化しました"
}

// 3. ネットワークエラー (将来の拡張)
// - 現状はLocalStorageのみなので該当なし
// - 将来のAPI連携時に考慮

// 4. バリデーションエラー
// - フォーム送信時にエラーメッセージ表示
// - フィールドごとにエラー表示
```

### 7.2 エラー境界

```typescript
// components/ErrorBoundary.tsx

class ErrorBoundary extends React.Component {
  // アプリ全体をラップ
  // 予期しないエラーをキャッチしてフォールバックUI表示
  // エラーログを記録 (console.error)
}
```

## 8. テスト戦略

### 8.1 テストレベル

```typescript
// 1. Unit Tests (Vitest)
// - ユーティリティ関数
// - サービス層
// - カスタムHooks

describe('todoService', () => {
  test('should create a new todo with valid data', () => {
    const todo = createTodo({ title: 'Test', ... });
    expect(todo).toHaveProperty('id');
    expect(todo.status).toBe('pending');
  });
});

// 2. Component Tests (React Testing Library)
// - 個別コンポーネント
// - ユーザーインタラクション

describe('TodoItem', () => {
  test('should toggle status on checkbox click', () => {
    render(<TodoItem todo={mockTodo} onStatusChange={mockFn} />);
    fireEvent.click(screen.getByRole('checkbox'));
    expect(mockFn).toHaveBeenCalledWith(mockTodo.id);
  });
});

// 3. Integration Tests
// - Store + Components
// - 複数コンポーネント間の連携

// 4. E2E Tests (Playwright) - オプション
// - 主要なユーザーフロー
// - Todo作成 → 編集 → 削除
```

### 8.2 テストカバレッジ目標

- **Unit Tests**: 80%以上
- **Component Tests**: 主要コンポーネント100%
- **Integration Tests**: 主要フロー100%

## 9. 実装優先順位

### Phase 1: MVP (最小限の機能)
1. データモデル定義 (types/todo.ts)
2. Zustand Store基本実装
3. LocalStorage Service
4. TodoList + TodoItem (表示のみ)
5. TodoForm (作成・編集)
6. 基本的なCRUD操作

### Phase 2: コア機能
1. フィルタリング機能
2. ソート機能
3. ステータス管理
4. 統計表示
5. バリデーション強化

### Phase 3: UX向上
1. カンバンビュー
2. ドラッグ&ドロップ
3. タグ管理
4. 検索機能
5. レスポンシブ対応

### Phase 4: 品質向上
1. エラーハンドリング
2. ローディング状態
3. アニメーション
4. アクセシビリティ
5. パフォーマンス最適化

## 10. セキュリティ考慮事項

### 10.1 XSS対策
- Reactのデフォルトエスケープを活用
- dangerouslySetInnerHTMLは使用しない
- ユーザー入力をサニタイズ (特にタグ入力)

### 10.2 データ整合性
- LocalStorage読み込み時にスキーマバリデーション
- 破損データの検出と修復
- バージョン管理でマイグレーション対応

### 10.3 プライバシー
- ローカルストレージのみ使用 (外部送信なし)
- 将来的なバックエンド連携時はHTTPS必須

## 11. 将来の拡張性

### 11.1 検討事項
- **バックエンド連携**: REST API / GraphQL
- **リアルタイム同期**: WebSocket
- **オフライン対応**: Service Worker + IndexedDB
- **マルチデバイス同期**: クラウドストレージ
- **コラボレーション**: 複数ユーザー対応
- **通知機能**: 期限前リマインダー
- **添付ファイル**: 画像・ファイルのアップロード
- **サブタスク**: Todoの階層化

### 11.2 拡張設計
- サービス層を抽象化 (LocalStorage / API切り替え可能)
- 認証・認可の考慮
- データ同期の競合解決戦略

## 12. 開発環境設定

### 12.1 必要なパッケージ

```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "zustand": "^4.4.0",
    "date-fns": "^2.30.0"
  },
  "devDependencies": {
    "@types/react": "^18.2.0",
    "@types/react-dom": "^18.2.0",
    "typescript": "^5.0.0",
    "vite": "^5.0.0",
    "vitest": "^1.0.0",
    "@testing-library/react": "^14.0.0",
    "@testing-library/jest-dom": "^6.0.0",
    "tailwindcss": "^3.3.0",
    "autoprefixer": "^10.4.0",
    "postcss": "^8.4.0",
    "eslint": "^8.0.0",
    "prettier": "^3.0.0"
  }
}
```

### 12.2 開発ツール設定
- **ESLint**: コード品質チェック
- **Prettier**: コードフォーマット
- **TypeScript**: 厳格モード有効化
- **Vite**: 高速な開発サーバー

---

## 変更履歴

| 日付 | バージョン | 変更内容 | 作成者 |
|------|-----------|---------|--------|
| 2025-10-13 | 1.0.0 | 初版作成 | Claude |

## レビュー状態

- [ ] 技術設計レビュー完了
- [ ] アーキテクチャ承認
- [ ] セキュリティレビュー完了

---

**次のステップ**: `/kiro:spec-tasks todo-app` を実行してタスクリストを生成してください。
