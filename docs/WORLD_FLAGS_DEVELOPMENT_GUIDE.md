# 世界の国々×国旗マスター 開発ガイド

都道府県マスターをベースにした開発手順

---

## 📋 目次

1. [プロジェクトのセットアップ](#1-プロジェクトのセットアップ)
2. [データ構造の設計](#2-データ構造の設計)
3. [国旗データの準備](#3-国旗データの準備)
4. [コンポーネントの改修](#4-コンポーネントの改修)
5. [相互リンク機能の実装](#5-相互リンク機能の実装)
6. [テストとデバッグ](#6-テストとデバッグ)
7. [デプロイ](#7-デプロイ)

---

## 1. プロジェクトのセットアップ

### 1-1. プロジェクトをコピー

```bash
# 新しいディレクトリを作成
cd ~/Desktop/App
cp -r Prefecture-Master World-Flags-Master
cd World-Flags-Master

# Gitの履歴をリセット（オプション）
rm -rf .git
git init
```

### 1-2. package.jsonの更新

```json
{
  "name": "world-flags-master",
  "version": "1.0.0",
  "description": "世界の国々学習アプリ - 中学受験対策"
}
```

### 1-3. 依存関係のインストール

```bash
npm install
```

---

## 2. データ構造の設計

### 2-1. 国データの構造

`src/data/countries.json` を作成：

```json
[
  {
    "id": 1,
    "name": "日本",
    "nameEn": "Japan",
    "capital": "東京",
    "capitalEn": "Tokyo",
    "continent": "アジア",
    "region": "東アジア",
    "flagEmoji": "🇯🇵",
    "flagImage": "/flags/jp.svg",
    "population": "約1.26億人",
    "area": "約37.8万km²",
    "languages": ["日本語"],
    "currency": "円 (JPY)",
    "famous": [
      "富士山",
      "京都の寺社",
      "東京タワー"
    ],
    "products": [
      "自動車",
      "電子機器",
      "アニメ・マンガ"
    ],
    "mnemonic": "🗾 日の丸は赤い丸が太陽を表す。首都は東京で、富士山が有名。",
    "examTips": "首都・東京は頻出。G7加盟国であることも重要。",
    "examFrequency": "high",
    "order": "アジア 1位"
  }
]
```

### 2-2. 用語集データの構造

`src/data/geography-world-terms.json` を作成：

```json
[
  {
    "id": 1,
    "term": "G7（主要7カ国）",
    "kana": "じーせぶん",
    "definition": "世界の主要な先進7カ国。日本、アメリカ、イギリス、フランス、ドイツ、イタリア、カナダ。",
    "category": "国際",
    "relatedTerms": ["先進国", "国際会議"],
    "examFrequency": "high"
  }
]
```

---

## 3. 国旗データの準備

### 3-1. 国旗画像の入手方法

#### オプション1: 絵文字を使用（簡単）
- 国旗絵文字をそのまま使用
- 例：🇯🇵 🇺🇸 🇬🇧
- メリット：準備不要、軽量
- デメリット：環境によって見た目が違う

#### オプション2: SVGファイルを使用（推奨）
- Flagpack（https://flagpack.xyz/）などから無料DL
- `public/flags/` フォルダに配置
- 例：`jp.svg`, `us.svg`, `gb.svg`

```bash
# publicフォルダに配置
mkdir public/flags
# SVGファイルをダウンロードして配置
```

#### オプション3: Twemoji（Twitter絵文字）
- https://github.com/twitter/twemoji
- 統一された見た目

### 3-2. 主要50カ国リスト

#### アジア（12カ国）
1. 🇯🇵 日本
2. 🇨🇳 中国
3. 🇰🇷 韓国
4. 🇮🇳 インド
5. 🇹🇭 タイ
6. 🇸🇬 シンガポール
7. 🇲🇾 マレーシア
8. 🇮🇩 インドネシア
9. 🇵🇭 フィリピン
10. 🇻🇳 ベトナム
11. 🇸🇦 サウジアラビア
12. 🇦🇪 アラブ首長国連邦

#### ヨーロッパ（15カ国）
13. 🇬🇧 イギリス
14. 🇫🇷 フランス
15. 🇩🇪 ドイツ
16. 🇮🇹 イタリア
17. 🇪🇸 スペイン
18. 🇷🇺 ロシア
19. 🇳🇱 オランダ
20. 🇧🇪 ベルギー
21. 🇨🇭 スイス
22. 🇸🇪 スウェーデン
23. 🇳🇴 ノルウェー
24. 🇩🇰 デンマーク
25. 🇬🇷 ギリシャ
26. 🇵🇹 ポルトガル
27. 🇵🇱 ポーランド

#### 北アメリカ（3カ国）
28. 🇺🇸 アメリカ
29. 🇨🇦 カナダ
30. 🇲🇽 メキシコ

#### 南アメリカ（5カ国）
31. 🇧🇷 ブラジル
32. 🇦🇷 アルゼンチン
33. 🇨🇱 チリ
34. 🇵🇪 ペルー
35. 🇨🇴 コロンビア

#### アフリカ（8カ国）
36. 🇪🇬 エジプト
37. 🇿🇦 南アフリカ
38. 🇳🇬 ナイジェリア
39. 🇰🇪 ケニア
40. 🇪🇹 エチオピア
41. 🇲🇦 モロッコ
42. 🇬🇭 ガーナ
43. 🇹🇿 タンザニア

#### オセアニア（2カ国）
44. 🇦🇺 オーストラリア
45. 🇳🇿 ニュージーランド

#### その他重要国（5カ国）
46. 🇺🇦 ウクライナ
47. 🇹🇷 トルコ
48. 🇮🇱 イスラエル
49. 🇰🇵 北朝鮮
50. 🇨🇺 キューバ

---

## 4. コンポーネントの改修

### 4-1. ファイル名の変更

#### Before（都道府県版）→ After（国旗版）
```
src/data/
  prefectures.json → countries.json
  allprefectures.json → allcountries.json
  geography-terms.json → geography-world-terms.json

src/components/
  PrefectureCard.jsx → CountryCard.jsx
  DailyPrefecture.jsx → DailyCountry.jsx
```

### 4-2. App.jsxの修正

```jsx
// Before
import prefecturesData from './data/prefectures.json';

// After
import countriesData from './data/countries.json';
```

### 4-3. Header.jsxの修正

```jsx
// Before
<h1 className="text-xl font-bold gradient-text">
  都道府県マスター
</h1>

// After
<h1 className="text-xl font-bold gradient-text">
  世界の国々マスター
</h1>
```

### 4-4. タブ名の変更

```jsx
// Before
const modes = [
  { id: 'study', label: '学習', icon: BookOpen },
  // 「重要7都道府県」

// After
const modes = [
  { id: 'study', label: '学習', icon: BookOpen },
  // 「重要50カ国」
```

### 4-5. LocalStorageキーの変更

重要：都道府県版とデータが混ざらないように

```jsx
// Before
useLocalStorage('learnedPrimeMinisterIds', [])

// After
useLocalStorage('learnedCountryIds', [])
```

---

## 5. 相互リンク機能の実装

### 5-1. リンク用コンポーネントの作成

`src/components/AppLinks.jsx` を作成：

```jsx
import { ExternalLink } from 'lucide-react';

const AppLinks = ({ currentApp = 'countries' }) => {
  const apps = [
    {
      id: 'prefectures',
      name: '都道府県マスター',
      url: 'https://prefecture-master.vercel.app/',
      emoji: '🗾',
      description: '日本の47都道府県を学習'
    },
    {
      id: 'countries',
      name: '世界の国々マスター',
      url: 'https://world-flags-master.vercel.app/',
      emoji: '🌍',
      description: '世界の国々と国旗を学習'
    },
    // 将来の拡張用
    // {
    //   id: 'samurai',
    //   name: '戦国武将マスター',
    //   url: 'https://samurai-master.vercel.app/',
    //   emoji: '⚔️',
    //   description: '戦国時代の武将を学習'
    // }
  ];

  const otherApps = apps.filter(app => app.id !== currentApp);

  return (
    <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 mb-6">
      <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
        📚 他のマスターシリーズ
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {otherApps.map(app => (
          <a
            key={app.id}
            href={app.url}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white rounded-lg p-4 hover:shadow-lg transition-all border-2 border-transparent hover:border-blue-300"
          >
            <div className="flex items-start gap-3">
              <div className="text-3xl">{app.emoji}</div>
              <div className="flex-1">
                <h4 className="font-bold text-gray-900 mb-1 flex items-center gap-2">
                  {app.name}
                  <ExternalLink size={16} className="text-gray-400" />
                </h4>
                <p className="text-sm text-gray-600">{app.description}</p>
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default AppLinks;
```

### 5-2. Footerに相互リンクを追加

`src/components/Footer.jsx` を修正：

```jsx
import AppLinks from './AppLinks';

const Footer = () => {
  return (
    <footer>
      {/* 相互リンクセクションを追加 */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <AppLinks currentApp="countries" />
      </div>
      
      {/* 既存のFooter内容 */}
      ...
    </footer>
  );
};
```

### 5-3. ホーム画面にも表示

`src/components/DailyCountry.jsx` の下部に追加：

```jsx
import AppLinks from './AppLinks';

const DailyCountry = ({ countriesData }) => {
  return (
    <div>
      {/* 既存のコンテンツ */}
      ...
      
      {/* 相互リンク */}
      <AppLinks currentApp="countries" />
    </div>
  );
};
```

---

## 6. テストとデバッグ

### 6-1. チェックリスト

#### データ確認
- [ ] countries.jsonのデータが正しい
- [ ] 国旗絵文字が表示される
- [ ] 首都名が正しい
- [ ] 大陸・地域の分類が正しい

#### 機能確認
- [ ] 学習モードが動作する
- [ ] クイズモードが動作する
- [ ] 一覧表示が動作する
- [ ] 用語集が動作する
- [ ] 成績記録が動作する
- [ ] LocalStorageが正しく動作する

#### UI確認
- [ ] タイトルが「世界の国々マスター」
- [ ] 国旗が正しく表示される
- [ ] レスポンシブデザインが機能する
- [ ] 相互リンクが正しく表示される

#### SEO確認
- [ ] index.htmlのタイトル・説明を更新
- [ ] OGP画像を準備
- [ ] sitemap.xmlを更新

### 6-2. ローカルテスト

```bash
# 開発サーバー起動
npm run dev

# ブラウザで確認
# http://localhost:5173
```

### 6-3. ビルドテスト

```bash
# プロダクションビルド
npm run build

# ビルド結果のプレビュー
npm run preview
```

---

## 7. デプロイ

### 7-1. GitHubリポジトリ作成

```bash
# Gitの初期化（まだの場合）
git init
git add .
git commit -m "Initial commit: 世界の国々マスター"

# GitHubリポジトリを作成
# https://github.com/new

# リモートを追加
git remote add origin https://github.com/tomota53/world-flags-master.git
git branch -M main
git push -u origin main
```

### 7-2. Vercelへデプロイ

1. https://vercel.com にアクセス
2. 「Import Project」をクリック
3. GitHubリポジトリを選択
4. 「Deploy」をクリック

### 7-3. カスタムドメインの設定（オプション）

Vercelのダッシュボード：
- Settings → Domains
- カスタムドメインを追加

---

## 8. 相互リンクの完全設定

### 8-1. 都道府県マスター側にもリンクを追加

都道府県マスターのリポジトリで：

```jsx
// src/components/AppLinks.jsx を追加
// Footer.jsx に AppLinks を追加
// currentApp="prefectures" として設定
```

### 8-2. 両アプリのデプロイURL確認

```
都道府県マスター: https://prefecture-master.vercel.app/
国々マスター: https://world-flags-master.vercel.app/
```

### 8-3. 両方を更新してデプロイ

```bash
# 両方のプロジェクトで
git add .
git commit -m "Add cross-app linking"
git push origin main
```

---

## 9. SEO対策

### 9-1. index.htmlの更新

```html
<title>世界の国々マスター | 中学受験生向け国旗学習アプリ 無料</title>
<meta name="description" content="中学受験に特化した世界の国々学習アプリ。50カ国の国旗、首都、位置を楽しく学習。クイズと暗記カードで効率的に覚えられる無料ツール。" />
<meta name="keywords" content="国旗,世界の国,首都,中学受験,地理,学習アプリ,クイズ,暗記,無料,小学生" />
```

### 9-2. sitemap.xmlの更新

```xml
<url>
  <loc>https://world-flags-master.vercel.app/</loc>
  <lastmod>2025-01-29</lastmod>
  <changefreq>weekly</changefreq>
  <priority>1.0</priority>
</url>
```

### 9-3. Google Search Consoleへ登録

1. 両アプリをそれぞれ登録
2. サイトマップを送信
3. 相互リンクのクロールを確認

---

## 10. 今後の拡張

### 10-1. 追加機能のアイデア

#### 地図機能
- 世界地図上での位置クリッククイズ
- 大陸・地域ごとの色分け
- 国境線の学習

#### より詳細なデータ
- 人口、面積の詳細
- 通貨の単位
- 世界遺産
- 主要都市

#### 難易度レベル
- レベル1：重要50カ国
- レベル2：主要100カ国
- レベル3：全195カ国

### 10-2. シリーズ第3弾の企画

次のアプリ候補：
1. 戦国武将マスター
2. 歴史人物マスター
3. 理科用語マスター

---

## 📋 開発チェックリスト

### Phase 1: セットアップ（1日）
- [ ] プロジェクトをコピー
- [ ] package.jsonを更新
- [ ] 依存関係をインストール

### Phase 2: データ準備（2-3日）
- [ ] countries.jsonを作成（50カ国）
- [ ] 国旗データを準備
- [ ] geography-world-terms.jsonを作成

### Phase 3: コンポーネント改修（2-3日）
- [ ] ファイル名を変更
- [ ] App.jsxを修正
- [ ] Header.jsxを修正
- [ ] 各コンポーネントを修正
- [ ] LocalStorageキーを変更

### Phase 4: 相互リンク実装（1日）
- [ ] AppLinksコンポーネント作成
- [ ] Footerに追加
- [ ] ホーム画面に追加
- [ ] 都道府県マスター側も更新

### Phase 5: テスト（1-2日）
- [ ] データ確認
- [ ] 機能確認
- [ ] UI確認
- [ ] レスポンシブ確認

### Phase 6: デプロイ（1日）
- [ ] GitHubにプッシュ
- [ ] Vercelへデプロイ
- [ ] SEO対策
- [ ] Google Search Console登録

---

## 🎯 開発期間の目安

**合計：7-10日間**

- セットアップ：1日
- データ準備：2-3日
- コンポーネント改修：2-3日
- 相互リンク：1日
- テスト：1-2日
- デプロイ：1日

---

## 📞 サポート

質問や相談は tomota53@yahoo.co.jp までお願いします。

---

## 📚 参考リソース

### 国旗データ
- Flagpack: https://flagpack.xyz/
- Twemoji: https://github.com/twitter/twemoji
- Wikipedia: 各国の基本情報

### 開発ツール
- React DevTools
- Vite Documentation
- Tailwind CSS Documentation

---

## 更新履歴

- 2025-01-29: 初版作成
  - 基本的な開発手順を記載
  - 相互リンク機能の実装方法を追加
  - データ構造の設計を明確化
