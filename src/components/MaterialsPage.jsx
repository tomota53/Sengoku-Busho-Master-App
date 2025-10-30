import { Star } from 'lucide-react';

const MaterialsPage = () => {
  const materials = [
    {
      category: "戦国武将図鑑・資料集",
      description: "戦国時代を視覚的に理解",
      icon: "⚔️",
      items: [
        {
          title: "戦国武将大百科: ビジュアル版 (1(東日本編)) ",
          price: "1,100円〜",
          rating: 4.0,
          reviews: 5,
          image: "🏯",
          url: "https://amzn.to/4nxk2jf", // ここにAmazonアソシエイトリンクを設定
          features: [
            "写真とイラストが豊富",
            "主要武将を網羅",
            "戦い・政策・文化を総合的に学習"
          ],
          recommended: [
            "楽しく学びたい人",
            "小4-小6",
            "歴史好きな人"
          ]
        },
        {
          title: "戦国武将大百科: ビジュアル版 (2(西日本編))",
          price: "1,100円〜",
          rating: 4.5,
          reviews: 3,
          image: "🏯",
          url: "https://amzn.to/3X8J4dv", // ここにAmazonアソシエイトリンクを設定
          features: [
            "写真とイラストが豊富",
            "主要武将を網羅",
            "戦い・政策・文化を総合的に学習"
          ],
          recommended: [
            "楽しく学びたい人",
            "小4-小6",
            "歴史好きな人"
          ]
        }
      ]
    },
    {
      category: "歴史マンガ",
      description: "マンガで楽しく学ぶ",
      icon: "📖",
      items: [
        {
          title: "小学館創立100周年企画 小学館版 学習まんが日本の歴史 全20巻",
          price: "19,360円〜",
          rating: 4.5,
          reviews: 188,
          image: "📖",
          url: "https://amzn.to/3LzT7Wt", // ここにAmazonアソシエイトリンクを設定
          features: [
            "マンガで楽しく学べる",
            "重要事件を詳しく解説",
            "中学受験に対応"
          ],
          recommended: [
            "マンガで覚えたい人",
            "小4-小6",
            "楽しく学びたい人"
          ]
        },
        {
          title: "角川まんが学習シリーズ 日本の歴史 5大特典つき全16巻+別巻5冊",
          price: "23,760円",
          rating: 4.4,
          reviews: 41,
          image: "📚",
          url: "https://amzn.to/47Ot1Yw", // ここにAマzonアソシエイトリンクを設定
          features: [
            "詳しい解説で理解が深まる",
            "戦国時代の章が充実",
            "受験に完全対応"
          ],
          recommended: [
            "じっくり学びたい人",
            "難関校を目指す人",
            "小5-小6"
          ]
        },
        {
          title: "集英社 コンパクト版 学習まんが 日本の歴史 全巻セット(全20巻+別巻2)",
          price: "18,590円",
          rating: 4.8,
          reviews: 33,
          image: "📕",
          url: "https://amzn.to/4oBLj4M", // ここにAmazonアソシエイトリンクを設定
          features: [
            "最新の研究を反映",
            "読みやすいストーリー",
            "受験に必要な知識を網羅"
          ],
          recommended: [
            "効率的に覚えたい人",
            "歴史が苦手な人",
            "小4-小6"
          ]
        }
      ]
    },
    {
      category: "参考書・問題集",
      description: "体系的に知識を整理",
      icon: "📝",
      items: [
        {
          title: "社会コアプラス: 中学入試小5・6年生対象 (サピックスメソッド)",
          price: "1,572円〜",
          rating: 4.4,
          reviews: 199,
          image: "📝",
          url: "https://amzn.to/4oOV7Zz", // ここにAmazonアソシエイトリンクを設定
          features: [
            "重要事項を厳選",
            "コンパクトで持ち運びやすい",
            "SAPIX監修の定番教材"
          ],
          recommended: [
            "効率的に覚えたい人",
            "塾に通っている人",
            "小5-小6"
          ]
        }
      ]
    }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* ヘッダー */}
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-3">
          🎓 中学受験 戦国武将学習おすすめ教材
        </h1>
        <p className="text-gray-600">
          戦国時代・戦国武将学習に役立つ教材を厳選してご紹介
        </p>
      </div>

      {/* 目次 */}
      <div className="mb-12 p-6 bg-blue-50 rounded-lg">
        <h2 className="font-bold text-lg mb-4">📋 目次</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {materials.map((cat, idx) => (
            <a
              key={idx}
              href={`#${cat.category}`}
              className="flex items-center gap-2 text-blue-600 hover:underline"
            >
              <span className="text-xl">{cat.icon}</span>
              <span className="text-sm">{cat.category}</span>
            </a>
          ))}
        </div>
      </div>

      {/* 各カテゴリ */}
      {materials.map((category, catIdx) => (
        <section key={catIdx} id={category.category} className="mb-16">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2 flex items-center gap-2">
              <span className="text-3xl">{category.icon}</span>
              {category.category}
            </h2>
            <p className="text-gray-600">{category.description}</p>
          </div>

          <div className="space-y-6">
            {category.items.map((item, itemIdx) => (
              <div
                key={itemIdx}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
              >
                <div className="md:flex gap-6">
                  {/* 商品画像エリア */}
                  <div className="md:w-48 mb-4 md:mb-0">
                    <div className="aspect-square bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center text-6xl">
                      {item.image}
                    </div>
                  </div>

                  {/* 商品情報 */}
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {item.title}
                    </h3>

                    {/* 評価 */}
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={16}
                            fill={i < Math.floor(item.rating) ? "currentColor" : "none"}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-600">
                        推定評価 {item.rating}
                      </span>
                    </div>

                    {/* 価格 */}
                    <div className="text-lg font-bold text-gray-600 mb-4">
                      {item.price}
                    </div>

                    {/* 特徴 */}
                    <div className="mb-4">
                      <h4 className="font-semibold text-gray-900 mb-2">
                        ✨ 特徴
                      </h4>
                      <ul className="space-y-1">
                        {item.features.map((feature, fIdx) => (
                          <li key={fIdx} className="text-sm text-gray-700">
                            • {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* おすすめな人 */}
                    <div className="mb-4">
                      <h4 className="font-semibold text-gray-900 mb-2">
                        👍 こんな人におすすめ
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {item.recommended.map((rec, rIdx) => (
                          <span
                            key={rIdx}
                            className="px-3 py-1 bg-green-100 text-green-700 text-sm rounded-full"
                          >
                            {rec}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* 購入ボタン */}
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block bg-gradient-to-r from-yellow-400 to-orange-400 text-white font-bold px-8 py-3 rounded-lg hover:shadow-lg transition-all"
                    >
                      Amazonで詳細を見る →
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}

      {/* フッター */}
      <div className="mt-12 p-6 bg-gray-100 rounded-lg">
        <h3 className="font-bold text-lg mb-3 text-center">
          💡 教材の活用アドバイス
        </h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-700">
          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold mb-2">📚 段階的な学習</h4>
            <p>まずは三英傑（信長・秀吉・家康）から始めて、徐々に範囲を広げていきましょう。</p>
          </div>
          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold mb-2">🎯 複数の教材を活用</h4>
            <p>図鑑・マンガ・カードを組み合わせると効果的です。</p>
          </div>
          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold mb-2">⏰ 毎日少しずつ</h4>
            <p>1日5-10分でも継続することが大切です。</p>
          </div>
          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold mb-2">🏯 大河ドラマと関連づけ</h4>
            <p>大河ドラマを見ながら学習すると記憶に残りやすいです。</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MaterialsPage;
