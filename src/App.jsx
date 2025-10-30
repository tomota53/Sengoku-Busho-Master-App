import { useState } from 'react';
import { Star, Users } from 'lucide-react';
import Header from './components/Header';
import Footer from './components/Footer';
import LearnMode from './components/LearnMode';
import QuizMode from './components/QuizMode';
import ListView from './components/ListView';
import DailyCountry from './components/DailyPrefecture';
import GlossaryView from './components/GlossaryView';
import QuizHistoryView from './components/QuizHistoryView';
import MaterialsPage from './components/MaterialsPage';
import historyTerms from './data/history-terms.json';
import bushoData from './data/busyo.json';
import useLocalStorage from './hooks/useLocalStorage';

// 学習モード
function StudyModeWithTabs({ countriesData }) {
  return (
    <>
      <DailyCountry countriesData={countriesData} />

      <div className="max-w-4xl mx-auto px-4 py-4">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          カード学習モード
        </h2>
      </div>
      
      <LearnMode prefecturesData={countriesData} />
    </>
  );
}

function App() {
  // 現在のモード（学習/クイズ/一覧）
  const [currentMode, setCurrentMode] = useState('study');

  // 学習済みIDをLocalStorageから取得
  const [learnedIds] = useLocalStorage('learnedBushoIds', []);

  // 学習進捗
  const progress = {
    learned: learnedIds.length,
    total: bushoData.length
  };

  return (
    <div className="min-h-screen">
      {/* ヘッダー */}
      <Header
        currentMode={currentMode}
        onModeChange={setCurrentMode}
        progress={progress}
      />

      {/* メインコンテンツ */}
      <main className="pb-20">
        {currentMode === 'study' && (
          <StudyModeWithTabs countriesData={bushoData} />
        )}

        {currentMode === 'quiz' && (
          <QuizMode prefecturesData={bushoData} />
        )}

        {currentMode === 'list' && (
          <ListView prefecturesData={bushoData} />
        )}

        {currentMode === 'glossary' && (
          <GlossaryView terms={historyTerms} />
        )}

        {currentMode === 'history' && (
          <QuizHistoryView />
        )}

        {currentMode === 'materials' && (
          <MaterialsPage />
        )}
      </main>

      {/* フッター */}
      <Footer />
    </div>
  );
}

export default App;
