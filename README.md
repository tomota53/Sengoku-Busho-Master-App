# 🌍 世界の国々マスター

中学受験生向けの世界地理学習アプリケーション

## 📖 概要

世界の国々マスターは、中学受験を目指す小学生が世界の国々と国旗を効率的に学習できる無料のWebアプリです。

### 主な機能

- **🎴 学習モード**: 50カ国の国旗、首都、特徴を暗記カード形式で学習
- **🎯 クイズモード**: 国当て、首都当て、順序当てなど多彩なクイズ
- **📋 一覧表示**: 大陸別にフィルター可能な国一覧
- **📚 用語集**: 世界地理の重要用語50語を収録
- **📊 成績管理**: クイズの成績を記録・確認
- **🛒 教材紹介**: おすすめの学習教材を紹介

## 🚀 技術スタック

- **フレームワーク**: React 18.3
- **ビルドツール**: Vite 6.0
- **スタイリング**: Tailwind CSS 3.4
- **アイコン**: Lucide React
- **国旗絵文字**: Twemoji 14.0
- **デプロイ**: Vercel

## 📦 インストール

```bash
# リポジトリをクローン
git clone https://github.com/YOUR_USERNAME/world-flags-master.git

# ディレクトリに移動
cd world-flags-master

# 依存関係をインストール
npm install

# 開発サーバーを起動
npm run dev
```

## 🛠️ 開発コマンド

```bash
# 開発サーバー起動
npm run dev

# プロダクションビルド
npm run build

# プレビュー
npm run preview

# Lint
npm run lint
```

## 📁 プロジェクト構造

```
world-flags-master/
├── public/              # 静的ファイル
│   ├── manifest.json   # PWA設定
│   ├── robots.txt      # SEO設定
│   └── sitemap.xml     # サイトマップ
├── src/
│   ├── components/     # Reactコンポーネント
│   ├── data/          # 国データ、用語データ
│   ├── hooks/         # カスタムフック
│   ├── utils/         # ユーティリティ関数
│   └── App.jsx        # メインアプリ
├── docs/              # ドキュメント
└── index.html         # エントリーポイント
```

## 🎓 学習データ

- **国データ**: 50カ国（主要国）
  - 国名、首都、大陸、地域
  - 国旗絵文字
  - 人口、面積、言語、通貨
  - 有名な場所、主な産業
  - 覚え方のコツ、試験対策ヒント

- **用語集**: 50用語
  - 国際機関、地形、気候
  - 産業、文化、歴史
  - 経済、環境

## 🔗 関連プロジェクト

- [都道府県マスター](https://prefecture-master.vercel.app/) - 日本の47都道府県学習アプリ

## 📝 ライセンス

MIT License

## 👤 作者

tomohiro kawakami
- Email: tomota53@yahoo.co.jp

## 🙏 謝辞

このプロジェクトは、中学受験を頑張る全ての子どもたちのために作成されました。
