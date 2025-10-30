import { useState } from 'react';
import { ChevronDown, ChevronUp, Lightbulb, BookOpen } from 'lucide-react';

const BushoCard = ({ pm }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  // 受験頻出度に応じたバッジのスタイル
  const getFrequencyBadge = (frequency) => {
    const badges = {
      high: { text: '最重要', gradient: 'from-red-500 to-pink-500' },
      medium: { text: '重要', gradient: 'from-yellow-500 to-orange-500' },
      low: { text: '基本', gradient: 'from-blue-500 to-cyan-500' }
    };
    return badges[frequency] || badges.low;
  };

  const badge = getFrequencyBadge(pm.examFrequency);

  return (
    <div className="card-modern overflow-hidden mb-4 animate-fade-in hover:scale-[1.02] transition-transform duration-300">
      {/* カードヘッダー - 常に表示 */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full p-5 text-left focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-2xl"
      >
        <div className="flex items-start gap-4">
          {/* 絵文字 */}
          <div className="text-5xl flex-shrink-0 animate-float">
            {pm.emoji}
          </div>

          {/* 基本情報 */}
          <div className="flex-grow min-w-0">
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <h3 className="text-xl font-bold text-gray-900">
                {pm.name}
              </h3>
              <span className={`bg-gradient-to-r ${badge.gradient} text-white text-xs px-3 py-1 rounded-full font-bold shadow-md`}>
                ★ {badge.text}
              </span>
            </div>
            
            <p className="text-sm text-gray-600 mb-2 font-medium">
              本拠地: {pm.domain}
            </p>
            
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="glass-dark px-3 py-1.5 rounded-lg font-semibold text-gray-700">
                {pm.period}
              </span>
              <span className="glass-dark px-3 py-1.5 rounded-lg font-semibold text-gray-700">
                {pm.clan}
              </span>
            </div>
          </div>

          {/* 展開アイコン */}
          <div className="flex-shrink-0 text-gray-400 transition-transform duration-300" style={{ transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)' }}>
            <ChevronDown size={24} />
          </div>
        </div>
      </button>

      {/* 詳細情報 - 展開時のみ表示 */}
      {isExpanded && (
        <div className="px-5 pb-5 border-t border-gray-100 pt-4 animate-fade-in">
          {/* 基本情報 */}
          <div className="mb-4 p-3 glass-dark rounded-xl space-y-2">
            <p className="text-sm text-gray-700">
              <span className="font-bold text-gray-900">🏯 本拠地：</span>
              {pm.domain}
            </p>
            <p className="text-sm text-gray-700">
              <span className="font-bold text-gray-900">⏳ 生没年：</span>
              {pm.birth}〜{pm.death}
            </p>
            <p className="text-sm text-gray-700">
              <span className="font-bold text-gray-900">👤 役職：</span>
              {pm.position}
            </p>
            <p className="text-sm text-gray-700">
              <span className="font-bold text-gray-900">⚔️ 氏族：</span>
              {pm.clan}
            </p>
            {pm.motto && (
              <p className="text-sm text-gray-700">
                <span className="font-bold text-gray-900">📜 異名：</span>
                {pm.motto}
              </p>
            )}
          </div>

          {/* 有名な出来事・戦い */}
          {pm.famous && pm.famous.length > 0 && (
            <div className="mb-4">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-lg">⚔️</span>
                <h4 className="text-base font-bold text-gray-900">
                  有名な出来事・戦い
                </h4>
              </div>
              <ul className="space-y-2">
                {pm.famous.map((event, index) => (
                  <li key={index} className="text-sm text-gray-700 flex items-start p-3 glass-dark rounded-lg hover:shadow-md transition-shadow">
                    <span className="text-primary-500 mr-2 text-lg">✓</span>
                    <span className="font-medium">{event}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* 主な業績 */}
          {pm.achievements && pm.achievements.length > 0 && (
            <div className="mb-4">
              <div className="flex items-center gap-2 mb-3">
                <BookOpen size={18} className="text-primary-600" />
                <h4 className="text-base font-bold text-gray-900">
                  主な業績
                </h4>
              </div>
              <ul className="space-y-2">
                {pm.achievements.map((achievement, index) => (
                  <li key={index} className="text-sm text-gray-700 flex items-start p-3 glass-dark rounded-lg hover:shadow-md transition-shadow">
                    <span className="text-primary-500 mr-2 text-lg">✓</span>
                    <span className="font-medium">{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* 人物像 */}
          {pm.personality && (
            <div className="mb-4 p-3 glass-dark rounded-xl">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-lg">👤</span>
                <h4 className="text-base font-bold text-gray-900">
                  人物像
                </h4>
              </div>
              <p className="text-sm text-gray-700">
                {pm.personality}
              </p>
            </div>
          )}

          {/* 死因 */}
          {pm.deathCause && (
            <div className="mb-4 p-3 glass-dark rounded-xl">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-lg">💀</span>
                <h4 className="text-base font-bold text-gray-900">
                  最期
                </h4>
              </div>
              <p className="text-sm text-gray-700">
                {pm.deathCause}
              </p>
            </div>
          )}

          {/* 語呂合わせ */}
          {pm.mnemonic && (
            <div className="mb-4">
              <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-4 rounded-2xl shadow-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Lightbulb size={20} className="text-white" />
                  <h4 className="font-bold text-white">
                    覚え方のコツ
                  </h4>
                </div>
                <p className="text-white text-base font-bold leading-relaxed">
                  💡 {pm.mnemonic}
                </p>
              </div>
            </div>
          )}

          {/* 試験対策ヒント */}
          {pm.examTips && (
            <div className="mb-4">
              <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-4 rounded-2xl shadow-lg">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">📝</span>
                  <h4 className="font-bold text-white">
                    試験対策ヒント
                  </h4>
                </div>
                <p className="text-white text-sm leading-relaxed">
                  {pm.examTips}
                </p>
              </div>
            </div>
          )}

        </div>
      )}
    </div>
  );
};

export default BushoCard;
