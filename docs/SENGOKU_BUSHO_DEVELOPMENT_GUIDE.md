# 戦国武将マスター 開発ガイド

世界の国々マスターをベースにした開発手順

---

## 📋 目次

1. [プロジェクトのセットアップ](#1-プロジェクトのセットアップ)
2. [データ構造の設計](#2-データ構造の設計)
3. [コンポーネントの改修](#3-コンポーネントの改修)
4. [相互リンク機能の実装](#4-相互リンク機能の実装)
5. [テストとデバッグ](#5-テストとデバッグ)
6. [デプロイ](#6-デプロイ)

---

## 1. プロジェクトのセットアップ

### 1-1. プロジェクトをコピー

```bash
# 新しいディレクトリを作成
cd ~/Desktop/App
cp -r World-Flags-Master Sengoku-Busho-Master
cd Sengoku-Busho-Master

# Gitの履歴をリセット（オプション）
rm -rf .git
git init
```

### 1-2. package.jsonの更新

```json
{
  "name": "sengoku-busho-master",
  "version": "1.0.0",
  "description": "戦国武将学習アプリ - 中学受験対策"
}
```

### 1-3. 依存関係のインストール

```bash
npm install
```

---

## 2. データ構造の設計

### 2-1. 武将データの構造

`src/data/busho.json` を作成：

```json
[
  {
    "id": 1,
    "name": "織田信長",
    "nameKana": "おだのぶなが",
    "period": "戦国時代",
    "birth": "1534年",
    "death": "1582年",
    "domain": "尾張（愛知県）",
    "emoji": "⚔️",
    "image": "/images/oda-nobunaga.jpg",
    "position": "天下人",
    "clan": "織田氏",
    "motto": "天下布武",
    "famous": [
      "桶狭間の戦い（1560年）",
      "長篠の戦い（1575年）",
      "安土城建築",
      "楽市楽座政策"
    ],
    "achievements": [
      "室町幕府の滅亡",
      "天下統一への道筋",
      "鉄砲の戦術的活用",
      "経済改革"
    ],
    "relations": [
      {
        "name": "豊臣秀吉",
        "relation": "家臣"
      },
      {
        "name": "徳川家康",
        "relation": "同盟者"
      },
      {
        "name": "明智光秀",
        "relation": "家臣→謀反"
      }
    ],
    "personality": "革新的で合理主義。短気だが天才的な軍略家。",
    "deathCause": "本能寺の変で明智光秀に襲撃される",
    "mnemonic": "🔥 信長は「信」じて長く戦う。革新的な戦術で天下統一を目指した。本能寺の変で最期。",
    "examTips": "桶狭間の戦い、長篠の戦い、楽市楽座、本能寺の変は必須。室町幕府を滅ぼしたことも重要。",
    "examFrequency": "high",
    "era": "安土桃山時代"
  },
  {
    "id": 2,
    "name": "豊臣秀吉",
    "nameKana": "とよとみひでよし",
    "period": "戦国時代～安土桃山時代",
    "birth": "1537年",
    "death": "1598年",
    "domain": "大坂（大阪府）",
    "emoji": "🏯",
    "position": "天下人・関白",
    "clan": "豊臣氏",
    "motto": "天下統一",
    "famous": [
      "中国大返し",
      "山崎の戦い（1582年）",
      "小田原征伐（1590年）",
      "朝鮮出兵（文禄・慶長の役）"
    ],
    "achievements": [
      "天下統一の達成",
      "太閤検地",
      "刀狩令",
      "大坂城建築"
    ],
    "relations": [
      {
        "name": "織田信長",
        "relation": "主君"
      },
      {
        "name": "徳川家康",
        "relation": "家臣→ライバル"
      },
      {
        "name": "石田三成",
        "relation": "家臣"
      }
    ],
    "personality": "庶民出身。人たらしで調略に長ける。野心家。",
    "deathCause": "病死（朝鮮出兵中）",
    "mnemonic": "🌾 秀吉は農民から天下人へ。太閤検地と刀狩で身分制度を固めた。",
    "examTips": "太閤検地、刀狩令、朝鮮出兵は頻出。農民出身で天下統一を達成したことが特徴。",
    "examFrequency": "high",
    "era": "安土桃山時代"
  },
  {
    "id": 3,
    "name": "徳川家康",
    "nameKana": "とくがわいえやす",
    "period": "戦国時代～江戸時代",
    "birth": "1543年",
    "death": "1616年",
    "domain": "江戸（東京都）",
    "emoji": "🦅",
    "position": "征夷大将軍",
    "clan": "徳川氏（松平氏）",
    "motto": "鳴かぬなら鳴くまで待とう時鳥",
    "famous": [
      "関ヶ原の戦い（1600年）",
      "大坂の陣（1614-1615年）",
      "江戸幕府開府（1603年）",
      "武家諸法度"
    ],
    "achievements": [
      "江戸幕府の樹立",
      "約260年の平和（江戸時代）",
      "参勤交代制度",
      "幕藩体制の確立"
    ],
    "relations": [
      {
        "name": "織田信長",
        "relation": "同盟者"
      },
      {
        "name": "豊臣秀吉",
        "relation": "主君"
      },
      {
        "name": "石田三成",
        "relation": "敵対"
      }
    ],
    "personality": "忍耐強く慎重。長期的な視点で戦略を立てる。",
    "deathCause": "老衰",
    "mnemonic": "🏯 家康は「家」を守り「康」らかに。関ヶ原で勝利し江戸幕府を開く。",
    "examTips": "関ヶ原の戦い、江戸幕府開府、武家諸法度、参勤交代は必須。約260年続く江戸時代の基礎を作った。",
    "examFrequency": "high",
    "era": "安土桃山時代～江戸時代"
  }
]
```

### 2-2. 用語集データの構造

`src/data/history-terms.json` を作成：

```json
[
  {
    "id": 1,
    "term": "戦国時代",
    "kana": "せんごくじだい",
    "definition": "1467年の応仁の乱から1590年の豊臣秀吉による天下統一まで約120年間。各地の大名が争った時代。",
    "category": "時代",
    "relatedTerms": ["応仁の乱", "下剋上", "天下統一"],
    "examFrequency": "high"
  },
  {
    "id": 2,
    "term": "安土桃山時代",
    "kana": "あづちももやまじだい",
    "definition": "1573年から1603年。織田信長の安土城と豊臣秀吉の伏見城（桃山）に由来。",
    "category": "時代",
    "relatedTerms": ["織田信長", "豊臣秀吉", "安土城"],
    "examFrequency": "high"
  },
  {
    "id": 3,
    "term": "本能寺の変",
    "kana": "ほんのうじのへん",
    "definition": "1582年、明智光秀が京都の本能寺で織田信長を襲撃した事件。信長は自害。",
    "category": "事件",
    "relatedTerms": ["織田信長", "明智光秀", "山崎の戦い"],
    "examFrequency": "high"
  },
  {
    "id": 4,
    "term": "関ヶ原の戦い",
    "kana": "せきがはらのたたかい",
    "definition": "1600年、徳川家康率いる東軍と石田三成率いる西軍が激突。東軍の勝利で家康の天下となる。",
    "category": "合戦",
    "relatedTerms": ["徳川家康", "石田三成", "天下分け目"],
    "examFrequency": "high"
  },
  {
    "id": 5,
    "term": "太閤検地",
    "kana": "たいこうけんち",
    "definition": "豊臣秀吉が行った全国的な土地調査。石高制を導入し、農民の年貢負担を明確化。",
    "category": "政策",
    "relatedTerms": ["豊臣秀吉", "石高制", "刀狩"],
    "examFrequency": "high"
  }
]
```

### 2-3. 主要50武将リスト

#### 戦国三英傑（最重要）
1. ⚔️ 織田信長
2. 🏯 豊臣秀吉
3. 🦅 徳川家康

#### 織田家臣団
4. 🗡️ 明智光秀
5. 🐒 前田利家
6. 👹 柴田勝家
7. ⚡ 丹羽長秀

#### 豊臣家臣団
8. 📜 石田三成
9. 🏹 加藤清正
10. 🐯 福島正則

#### 徳川家臣団
11. 🎯 本多忠勝
12. 💫 榊原康政
13. ⭐ 井伊直政
14. 🛡️ 酒井忠次

#### 甲斐武田氏
15. 🐉 武田信玄
16. 🌸 武田勝頼

#### 越後上杉氏
17. 🦁 上杉謙信
18. 🎭 上杉景勝
19. ⚡ 直江兼続

#### 小田原北条氏
20. 🏰 北条早雲
21. 🌊 北条氏康

#### 東北の雄
22. 🌙 伊達政宗
23. 🦅 最上義光

#### 中国地方
24. 🌟 毛利元就
25. 🏴 毛利輝元
26. 🗡️ 小早川隆景

#### 九州の大名
27. ⚔️ 島津義弘
28. 🏯 大友宗麟
29. 🎌 龍造寺隆信
30. 🌸 黒田官兵衛

#### 四国の大名
31. 🦊 長宗我部元親

#### 女性武将・姫
32. 🌸 濃姫（帰蝶）
33. 💮 お市の方
34. 🌺 淀殿
35. 🏵️ ねね（北政所）

#### その他重要武将
36. 🎯 真田幸村（信繁）
37. 🏹 真田昌幸
38. ⚔️ 浅井長政
39. 🗡️ 朝倉義景
40. 🏯 今川義元
41. 🌟 斎藤道三
42. 👹 松永久秀
43. 🎭 細川藤孝
44. 📜 千利休
45. 🏹 蒲生氏郷
46. ⚡ 藤堂高虎
47. 🎯 宇喜多秀家
48. 🌸 小西行長
49. 🦁 立花宗茂
50. 🗡️ 島左近

---

## 3. コンポーネントの改修

### 3-1. ファイル名の変更は不要

コンポーネント名はそのまま使用可能：
- `PrefectureCard.jsx` → `BushoCard.jsx` に改名（オプション）
- または内部の表示だけを変更

### 3-2. App.jsxの修正

```jsx
// Before
import countriesData from './data/countries.json';

// After
import bushoData from './data/busho.json';
```

### 3-3. Header.jsxの修正

```jsx
// Before
<h1 className="text-xl font-bold gradient-text">
  世界の国々マスター
</h1>

// After
<h1 className="text-xl font-bold gradient-text">
  戦国武将マスター
</h1>
```

### 3-4. 表示内容の調整

#### LearnMode.jsx
- 国旗 → 武将の家紋・肖像
- 首都 → 本拠地
- 大陸 → 時代
- 人口・面積 → 生没年・出身地

#### QuizMode.jsx
- 国当てクイズ → 武将当てクイズ
- 首都当てクイズ → 本拠地当てクイズ
- 順序当てクイズ → 活躍時期順クイズ

#### FilterBar.jsx
```jsx
// Before
const continents = ['すべて', 'アジア', 'ヨーロッパ', ...];

// After  
const periods = ['すべて', '戦国時代', '安土桃山時代', '江戸時代初期'];
```

### 3-5. LocalStorageキーの変更

```jsx
// Before
useLocalStorage('learnedCountryIds', [])
useLocalStorage('dailyCountryDate', '')

// After
useLocalStorage('learnedBushoIds', [])
useLocalStorage('dailyBushoDate', '')
```

---

## 4. 相互リンク機能の実装

### 4-1. AppLinks.jsxの更新

```jsx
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
    url: 'https://world-flags-app.vercel.app/',
    emoji: '🌍',
    description: '世界の国々と国旗を学習'
  },
  {
    id: 'busho',
    name: '戦国武将マスター',
    url: 'https://sengoku-busho-master.vercel.app/',
    emoji: '⚔️',
    description: '戦国武将と歴史を学習'
  }
];
```

### 4-2. currentAppの設定

```jsx
// Footer.jsx と DailyPrefecture.jsx
<AppLinks currentApp="busho" />
```

---

## 5. 教材ページの改修

### 5-1. MaterialsPage.jsxの更新

```jsx
const materials = [
  {
    category: "戦国武将図鑑・資料集",
    description: "戦国時代を視覚的に理解",
    icon: "⚔️",
    items: [
      {
        title: "小学生のための戦国武将図鑑",
        features: [
          "主要50武将を詳しく解説",
          "家系図付きで関係性が分かる",
          "合戦マップで地理も学習"
        ]
      }
    ]
  },
  {
    category: "歴史マンガ",
    icon: "📖",
    items: [
      {
        title: "学習まんが 日本の歴史 戦国時代編",
        features: [
          "マンガで楽しく学べる",
          "重要事件を詳しく解説",
          "中学受験に対応"
        ]
      }
    ]
  },
  {
    category: "カード・ゲーム教材",
    icon: "🎴",
    items: [
      {
        title: "戦国武将カード",
        features: [
          "カード形式で暗記",
          "武将の関係性が分かる",
          "携帯に便利"
        ]
      }
    ]
  }
];
```

---

## 6. 用語集の作成

### 6-1. history-terms.json

50個の歴史用語を追加：

#### カテゴリ分け
- **時代**（5語）: 戦国時代、安土桃山時代、江戸時代初期など
- **合戦**（10語）: 桶狭間の戦い、長篠の戦い、関ヶ原の戦いなど
- **政策**（10語）: 太閤検地、刀狩、楽市楽座など
- **事件**（10語）: 本能寺の変、山崎の戦い、大坂の陣など
- **文化**（8語）: 茶道、南蛮貿易、キリスト教伝来など
- **制度**（7語）: 石高制、兵農分離、参勤交代など

---

## 7. SEO対策

### 7-1. index.htmlの更新

```html
<title>戦国武将マスター | 中学受験生向け戦国時代学習アプリ 無料</title>
<meta name="description" content="中学受験に特化した戦国武将学習アプリ。織田信長、豊臣秀吉、徳川家康など50武将をクイズと暗記カードで楽しく学習。" />
<meta name="keywords" content="戦国武将,中学受験,歴史,学習アプリ,クイズ,暗記,織田信長,豊臣秀吉,徳川家康,無料,小学生" />

<!-- Open Graph -->
<meta property="og:url" content="https://sengoku-busho-master.vercel.app/" />
<meta property="og:title" content="戦国武将マスター | 中学受験生向け戦国時代学習アプリ" />
<meta property="og:description" content="中学受験に特化した戦国武将学習アプリ。50武将をクイズと暗記カードで楽しく学習。" />

<!-- JSON-LD -->
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "戦国武将マスター",
  "description": "中学受験に特化した戦国武将学習アプリ。",
  "url": "https://sengoku-busho-master.vercel.app/"
}
</script>
```

### 7-2. manifest.json

```json
{
  "name": "戦国武将マスター",
  "short_name": "戦国武将マスター",
  "description": "中学受験生向け戦国時代学習アプリ"
}
```

### 7-3. robots.txt

```
# robots.txt for 戦国武将マスター
Sitemap: https://sengoku-busho-master.vercel.app/sitemap.xml
```

### 7-4. sitemap.xml

```xml
<loc>https://sengoku-busho-master.vercel.app/</loc>
```

---

## 8. テストとデバッグ

### 8-1. チェックリスト

#### データ確認
- [ ] busho.jsonのデータが正しい
- [ ] 武将の家紋・絵文字が表示される
- [ ] 本拠地・生没年が正しい
- [ ] 時代の分類が正しい

#### 機能確認
- [ ] 学習モードが動作する
- [ ] クイズモードが動作する
- [ ] 一覧表示が動作する（時代フィルター）
- [ ] 用語集が動作する
- [ ] 成績記録が動作する
- [ ] LocalStorageが正しく動作する

#### UI確認
- [ ] タイトルが「戦国武将マスター」
- [ ] 武将カードが正しく表示される
- [ ] レスポンシブデザインが機能する
- [ ] 相互リンクが正しく表示される（3つのアプリ）

---

## 9. デプロイ

### 9-1. GitHubリポジトリ作成

```bash
git init
git add .
git commit -m "Initial commit: 戦国武将マスター"

# GitHubリポジトリを作成
git remote add origin https://github.com/tomota53/sengoku-busho-master.git
git branch -M main
git push -u origin main
```

### 9-2. Vercelへデプロイ

1. https://vercel.com にアクセス
2. 「Import Project」をクリック
3. GitHubリポジトリを選択
4. 「Deploy」をクリック

推奨URL: `sengoku-busho-master.vercel.app`

---

## 10. 他の2アプリへのリンク追加

### 10-1. 都道府県マスター側

`src/components/AppLinks.jsx` に戦国武将マスターを追加

### 10-2. 世界の国々マスター側

`src/components/AppLinks.jsx` に戦国武将マスターを追加

### 10-3. 3つのアプリで相互リンク完成

```
都道府県マスター ⇄ 世界の国々マスター ⇄ 戦国武将マスター
```

---

## 11. データ収集のポイント

### 11-1. 武将データの情報源

- Wikipedia（基本情報）
- 歴史教科書（中学受験用）
- 戦国武将図鑑
- NHK大河ドラマ公式サイト

### 11-2. 必須情報

各武将について：
1. **基本情報**: 名前、生没年、出身地
2. **重要事項**: 有名な戦い、政策、業績
3. **人間関係**: 主君、家臣、敵対者
4. **試験対策**: 頻出ポイント、覚え方のコツ

### 11-3. 優先順位

1. **最重要**（試験頻出度: high）
   - 織田信長、豊臣秀吉、徳川家康
   - 武田信玄、上杉謙信
   - 明智光秀、石田三成

2. **重要**（試験頻出度: medium）
   - その他の有名武将30名

3. **補足**（試験頻出度: low）
   - マイナー武将15名

---

## 12. デザインのカスタマイズ

### 12-1. テーマカラー

```css
/* 戦国テーマ */
--primary: #8B0000; /* ダークレッド */
--secondary: #FFD700; /* ゴールド */
--accent: #000000; /* ブラック */
```

### 12-2. フォント

```css
/* 和風フォント */
font-family: 'Noto Serif JP', serif;
```

### 12-3. アイコン・絵文字

- ⚔️ 刀・剣
- 🏯 城
- 🎌 旗
- 🏹 弓矢
- 👹 兜・鎧
- ⚡ 稲妻（戦闘）

---

## 13. 今後の拡張アイデア

### 13-1. 追加機能

- **家系図ビュー**: 武将の血縁関係を視覚化
- **合戦マップ**: 主要な戦いの場所を地図表示
- **年表モード**: 時系列で出来事を学習
- **武将比較**: 2人の武将を並べて比較

### 13-2. シリーズ第4弾の候補

1. 歴史人物マスター（幕末～明治維新）
2. 古代文明マスター（世界の古代文明）
3. 理科・科学者マスター

---

## 📋 開発チェックリスト

### Phase 1: セットアップ（1日）
- [ ] プロジェクトをコピー
- [ ] package.jsonを更新
- [ ] 依存関係をインストール

### Phase 2: データ準備（3-5日）
- [ ] busho.jsonを作成（50武将）
- [ ] 武将の画像・家紋データを準備
- [ ] history-terms.jsonを作成（50用語）

### Phase 3: コンポーネント改修（2-3日）
- [ ] App.jsxを修正
- [ ] Header.jsxを修正
- [ ] LearnMode.jsxを修正
- [ ] QuizMode.jsxを修正
- [ ] FilterBar.jsxを修正（時代フィルター）
- [ ] LocalStorageキーを変更

### Phase 4: 相互リンク実装（1日）
- [ ] AppLinksに戦国武将マスターを追加
- [ ] 他の2アプリにもリンクを追加

### Phase 5: 教材・用語集（1-2日）
- [ ] MaterialsPage.jsxを戦国時代向けに変更
- [ ] 歴史用語50個を追加

### Phase 6: テスト（1-2日）
- [ ] データ確認
- [ ] 機能確認
- [ ] UI確認

### Phase 7: デプロイ（1日）
- [ ] GitHubにプッシュ
- [ ] Vercelへデプロイ
- [ ] SEO対策
- [ ] Google Search Console登録

---

## 🎯 開発期間の目安

**合計：10-14日間**

- セットアップ：1日
- データ準備：3-5日（最も時間がかかる）
- コンポーネント改修：2-3日
- 相互リンク：1日
- 教材・用語集：1-2日
- テスト：1-2日
- デプロイ：1日

---

## 💡 成功のポイント

### 1. データの正確性
- 歴史的事実を正確に
