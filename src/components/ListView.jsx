import { useState, useMemo } from 'react';
import { Search, SortAsc, TrendingUp, Calendar, User } from 'lucide-react';
import BushoCard from './BushoCard';
import FilterBar from './FilterBar';
import useLocalStorage from '../hooks/useLocalStorage';

const ListView = ({ prefecturesData }) => {
  
  // 検索クエリ
  const [searchQuery, setSearchQuery] = useState('');
  
  // ソート順
  const [sortBy, setSortBy] = useState('era'); // era, frequency, name
  
  // フィルター状態
  const [filters, setFilters] = useState({
    frequency: 'all',
    era: 'all'
  });

  // 学習済みIDをLocalStorageから取得
  const [learnedIds] = useLocalStorage('learnedBushoIds', []);

  // 使用するデータ
  const currentData = prefecturesData;

  // フィルター変更ハンドラー
  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  // フィルター&検索&ソート適用
  const filteredAndSortedData = useMemo(() => {
    let result = currentData;

    // 検索フィルター
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(pm => 
        pm.name.toLowerCase().includes(query) ||
        (pm.nameEn && pm.nameEn.toLowerCase().includes(query)) ||
        pm.capital.toLowerCase().includes(query) ||
        pm.continent.toLowerCase().includes(query) ||
        pm.region.toLowerCase().includes(query) ||
        (pm.products && pm.products.some(p => p.toLowerCase().includes(query))) ||
        (pm.famous && pm.famous.some(f => f.toLowerCase().includes(query)))
      );
    }

    // 受験頻出度フィルター
    if (filters.frequency !== 'all') {
      result = result.filter(pm => pm.examFrequency === filters.frequency);
    }

    // 時代フィルター
    if (filters.era !== 'all') {
      result = result.filter(pm => pm.period === filters.era || pm.era === filters.era);
    }

    // ソート
    const sorted = [...result];
    switch (sortBy) {
      case 'era':
        // 時代順
        const eraOrder = { '戦国時代': 1, '安土桃山時代': 2, '江戸時代初期': 3 };
        sorted.sort((a, b) => (eraOrder[a.period] || eraOrder[a.era] || 999) - (eraOrder[b.period] || eraOrder[b.era] || 999));
        break;
      case 'frequency':
        // 受験頻出度順
        const frequencyOrder = { high: 1, medium: 2, low: 3 };
        sorted.sort((a, b) => frequencyOrder[a.examFrequency] - frequencyOrder[b.examFrequency]);
        break;
      case 'name':
        // 名前順（五十音）
        sorted.sort((a, b) => a.name.localeCompare(b.name, 'ja'));
        break;
      default:
        break;
    }

    return sorted;
  }, [currentData, searchQuery, filters, sortBy]);

  // 統計データ
  const statistics = useMemo(() => {
    const total = currentData.length;
    const learned = learnedIds.filter(id => currentData.some(pm => pm.id === id)).length;
    const highFrequency = currentData.filter(pm => pm.examFrequency === 'high').length;
    const highLearned = currentData.filter(pm => 
      pm.examFrequency === 'high' && learnedIds.includes(pm.id)
    ).length;

    return {
      total,
      learned,
      learnedPercentage: Math.round((learned / total) * 100),
      highFrequency,
      highLearned,
      highLearnedPercentage: highFrequency > 0 ? Math.round((highLearned / highFrequency) * 100) : 0
    };
  }, [currentData, learnedIds]);

  return (
    <div>
      {/* フィルターバー */}
      <FilterBar
        activeFilters={filters}
        onFilterChange={handleFilterChange}
      />

      {/* メインコンテンツ */}
      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* 統計表示 */}
        <div className="mb-6 grid grid-cols-2 gap-4">
          <div className="bg-white rounded-lg shadow-md p-4">
            <div className="text-sm text-gray-600 mb-1">全体の学習進捗</div>
            <div className="flex items-end gap-2 mb-2">
              <span className="text-3xl font-bold text-primary-600">
                {statistics.learned}
              </span>
              <span className="text-lg text-gray-600 mb-1">
                / {statistics.total}名
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${statistics.learnedPercentage}%` }}
              />
            </div>
            <div className="text-xs text-gray-600 mt-1 text-right">
              {statistics.learnedPercentage}%
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-4">
            <div className="text-sm text-gray-600 mb-1">頻出武将の進捗</div>
            <div className="flex items-end gap-2 mb-2">
              <span className="text-3xl font-bold text-red-600">
                {statistics.highLearned}
              </span>
              <span className="text-lg text-gray-600 mb-1">
                / {statistics.highFrequency}名
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-red-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${statistics.highLearnedPercentage}%` }}
              />
            </div>
            <div className="text-xs text-gray-600 mt-1 text-right">
              {statistics.highLearnedPercentage}%
            </div>
          </div>
        </div>

        {/* 結果数表示 */}
        <div className="mb-4">
          <div className="text-sm text-gray-600">
            {filteredAndSortedData.length}名の武将が見つかりました
            {searchQuery && (
              <span className="ml-2 text-primary-600 font-semibold">
                「{searchQuery}」
              </span>
            )}
          </div>
        </div>

        {/* 武将カード一覧 */}
        {filteredAndSortedData.length > 0 ? (
          <div className="space-y-4">
            {filteredAndSortedData.map(pm => {
              const isLearned = learnedIds.includes(pm.id);
              return (
                <div key={pm.id} className="relative">
                  {isLearned && (
                    <div className="absolute top-2 right-2 z-10 bg-green-500 text-white text-xs px-2 py-1 rounded-full font-semibold">
                      ✓ 学習済み
                    </div>
                  )}
                  <BushoCard pm={pm} />
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <p className="text-gray-500 text-lg mb-2">
              {searchQuery 
                ? '該当する武将が見つかりませんでした' 
                : '該当する武将が見つかりませんでした'}
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setFilters({ frequency: 'all', era: 'all' });
              }}
              className="text-primary-600 hover:text-primary-700 font-semibold"
            >
              検索とフィルターをリセット
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ListView;
