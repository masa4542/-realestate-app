# CLAUDE.md

このファイルは Claude Code (claude.ai/code) がこのリポジトリで作業する際のガイダンスを提供します。

## プロジェクト概要

**realestate-app** — React + Vite で構築された不動産管理アプリ。物件・入居者・賃貸契約を登録・管理し、家賃の入出金状況やメンテナンス履歴を追跡できる。

## デプロイ先

ローカル開発サーバー: `http://localhost:5173`

## 技術スタック

- **React 18** — UIコンポーネント・状態管理（`useState` / `useEffect`）
- **Vite 5** — ビルドツール・開発サーバー
- **CSS3** — コンポーネントごとのスタイル
- **localStorage** — 物件・契約データの永続化
- **gh-pages** — GitHub Pages へのデプロイ

## 開発コマンド

```bash
# 依存パッケージのインストール
npm install

# 開発サーバー起動（ホットリロードあり）
npm run dev

# プロダクションビルド（dist/ に出力）
npm run build

# GitHub Pages へデプロイ（build → gh-pages ブランチへ push）
npm run deploy
```

## アーキテクチャ

### ファイル構成

```
realestate-app/
├── CLAUDE.md
├── index.html                  # Vite エントリーポイント
├── vite.config.js              # base: '/realestate-app/' を設定
├── package.json
└── src/
    ├── main.jsx                # ReactDOM.createRoot のマウント
    ├── App.jsx                 # メインコンポーネント（状態・ロジック）
    ├── App.css                 # スタイル定義
    └── components/             # 分割コンポーネント置き場
        ├── PropertyList.jsx    # 物件一覧
        ├── PropertyForm.jsx    # 物件登録・編集フォーム
        ├── TenantList.jsx      # 入居者一覧
        └── ContractDetail.jsx  # 契約詳細
```

### データ形式

#### 物件（Property）

```js
{
  id: number,
  name: string,         // 物件名
  address: string,      // 住所
  type: string,         // "マンション" | "アパート" | "戸建て" など
  rooms: number,        // 部屋数
  rent: number,         // 家賃（円）
  status: string,       // "空室" | "入居中" | "メンテナンス中"
  createdAt: string,    // "YYYY-MM-DD"
}
```

#### 入居者（Tenant）

```js
{
  id: number,
  name: string,         // 氏名
  phone: string,        // 電話番号
  email: string,        // メールアドレス
  propertyId: number,   // 紐づく物件ID
  moveInDate: string,   // "YYYY-MM-DD"
  moveOutDate: string | null,
}
```

#### 契約（Contract）

```js
{
  id: number,
  propertyId: number,
  tenantId: number,
  startDate: string,    // "YYYY-MM-DD"
  endDate: string,      // "YYYY-MM-DD"
  rent: number,         // 月額家賃（円）
  deposit: number,      // 敷金（円）
  status: string,       // "契約中" | "終了"
}
```

### 状態管理

`App.jsx` 内で `useState` を使い、物件一覧（`properties`）・入居者一覧（`tenants`）・契約一覧（`contracts`）を管理する。
`useEffect` で各状態の変化を監視し、`localStorage` へ自動保存する。初期値は `localStorage` から復元する。

### コンポーネント構成

機能追加でコンポーネントを分割する場合は `src/components/` ディレクトリに配置する。

## コンポーネント命名規約

| 対象 | 規約 | 例 |
|---|---|---|
| コンポーネントファイル | PascalCase + `.jsx` | `PropertyItem.jsx` |
| コンポーネント関数 | PascalCase | `function PropertyItem()` |
| CSS クラス | kebab-case | `.property-item`, `.add-btn` |
| state 変数 | camelCase | `properties`, `selectedTenant` |
| イベントハンドラ | `handle` + 動詞 | `handleAdd`, `handleDelete` |

## コーディング規約

- インデントは **スペース2文字**
- セミコロンあり
- `const` / `let` を使用し、`var` は使わない
- コメントは日本語で記述する
- コンポーネントは関数宣言（`function` キーワード）で定義する

## Git 運用ルール

**コードを変更するたびに、必ずコミットしてGitHubへプッシュする。**

### 手順

1. 変更をステージング
   ```bash
   git add <変更したファイル>
   ```

2. 変更内容を簡潔に表すコミットメッセージでコミット
   ```bash
   git commit -m "変更内容の説明"
   ```

3. `main` ブランチへプッシュ
   ```bash
   git push origin main
   ```

### コミットメッセージ規約

- 日本語で記述する
- 変更の種別を先頭に付ける：
  - `feat:` — 新機能追加
  - `fix:` — バグ修正
  - `style:` — スタイル変更（機能に影響なし）
  - `refactor:` — リファクタリング
  - `docs:` — ドキュメント変更

例：`feat: 物件登録フォームを追加`、`fix: 家賃合計の計算バグを修正`

### 注意事項

- `--no-verify` でフックをスキップしない
- `git push --force` は使わない
- コミット前に `git diff` で変更内容を確認する
