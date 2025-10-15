# Todo App

シンプルで使いやすいTodoアプリケーション。Test-Driven Development (TDD) 方式で実装されています。

## 特徴

- ✅ タスクの作成・編集・削除
- ✅ タスクの完了/未完了の切り替え
- ✅ 優先度設定 (High/Medium/Low)
- ✅ ステータスフィルタリング (Pending/In Progress/Completed)
- ✅ 優先度フィルタリング
- ✅ ローカルストレージによるデータ永続化
- ✅ レスポンシブデザイン
- ✅ TypeScriptによる型安全性
- ✅ 包括的なテストカバレッジ (44 tests)

## 技術スタック

- **Frontend Framework**: React 18+ with TypeScript
- **State Management**: Zustand
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **Testing**: Vitest + React Testing Library
- **Data Persistence**: LocalStorage API

## プロジェクト構成

```
src/
├── components/
│   ├── todo/
│   │   ├── TodoList.tsx      # Todoリストコンテナ
│   │   ├── TodoItem.tsx      # 個別のTodoアイテム
│   │   ├── TodoForm.tsx      # Todo作成フォーム
│   │   └── TodoStats.tsx     # 統計情報表示
│   └── filters/
│       └── FilterPanel.tsx   # フィルターパネル
├── services/
│   ├── storageService.ts     # LocalStorage操作
│   └── todoService.ts        # Todoビジネスロジック
├── store/
│   └── useTodoStore.ts       # Zustand Store
└── types/
    └── todo.ts               # 型定義
```

## セットアップ

```bash
# 依存関係のインストール
npm install

# 開発サーバーの起動
npm run dev

# ビルド
npm run build

# テストの実行
npm test

# テストカバレッジの確認
npm run test:coverage
```

## 開発方法

このプロジェクトはKent BeckのTest-Driven Development (TDD) 方式に従って開発されました。

### TDDサイクル

1. **RED**: 失敗するテストを書く
2. **GREEN**: 最小限のコードでテストをパスさせる
3. **REFACTOR**: コードを改善しながらテストをグリーンに保つ

### テストの実行

```bash
# 全テストの実行
npm test

# 特定のテストファイルの実行
npm test -- src/services/todoService.test.ts

# ウォッチモード
npm test -- --watch

# カバレッジレポート
npm run test:coverage
```

## テストカバレッジ

- **StorageService**: 6 tests
- **TodoService**: 21 tests
- **Zustand Store**: 15 tests
- **Components**: 2 tests

合計: **44 tests** - 全てパス ✅

## 使い方

1. **タスクの追加**: 上部の入力フォームにタスク名を入力し、優先度を選択して「Add Todo」をクリック
2. **タスクの完了**: チェックボックスをクリックしてタスクを完了/未完了に切り替え
3. **タスクの削除**: 各タスクの右側にある「×」ボタンをクリック
4. **フィルタリング**: 左側のフィルターパネルでステータスや優先度を選択

## ライセンス

MIT
