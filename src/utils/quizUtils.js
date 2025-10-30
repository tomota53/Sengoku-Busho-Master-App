/**
 * クイズ生成ユーティリティ関数
 */

/**
 * 配列からランダムに要素を取得
 */
export const getRandomItems = (array, count) => {
  const shuffled = [...array].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, array.length));
};

/**
 * 配列からランダムに1つの要素を取得（除外リスト付き）
 */
export const getRandomItem = (array, exclude = []) => {
  const filtered = array.filter(item => !exclude.includes(item));
  if (filtered.length === 0) return null;
  return filtered[Math.floor(Math.random() * filtered.length)];
};

/**
 * 武将当てクイズの問題を生成
 */
export const generateNameQuiz = (prefecturesData, count = 10) => {
  const selected = getRandomItems(prefecturesData, count);
  
  return selected.map(busho => {
    // 間違いの選択肢を3つ選ぶ
    const wrongOptions = getRandomItems(
      prefecturesData.filter(p => p.id !== busho.id),
      3
    );
    
    // 正解と間違いをシャッフル
    const options = [...wrongOptions.map(p => p.name), busho.name]
      .sort(() => Math.random() - 0.5);
    
    // 有名な戦いまたは業績からランダムに1つ選ぶ
    const useAchievements = Math.random() > 0.5;
    const feature = useAchievements
      ? busho.achievements?.[Math.floor(Math.random() * (busho.achievements?.length || 1))]
      : busho.famous?.[Math.floor(Math.random() * (busho.famous?.length || 1))];
    
    const questionType = useAchievements ? '業績' : '出来事';
    
    return {
      type: 'name',
      question: `「${feature}」で知られる武将は誰でしょう？`,
      options,
      correctAnswer: busho.name,
      primeMinister: busho,
      hint: `${busho.period}の武将`
    };
  });
};

/**
 * 本拠地当てクイズの問題を生成
 */
export const generateAchievementQuiz = (prefecturesData, count = 10) => {
  const selected = getRandomItems(prefecturesData, count);
  
  return selected.map(busho => {
    // 間違いの選択肢を3つ選ぶ
    const wrongOptions = getRandomItems(
      prefecturesData.filter(p => p.id !== busho.id),
      3
    );
    
    // 正解と間違いをシャッフル
    const options = [...wrongOptions.map(p => p.domain), busho.domain]
      .sort(() => Math.random() - 0.5);
    
    return {
      type: 'achievement',
      question: `${busho.name}の本拠地はどこでしょう？`,
      options,
      correctAnswer: busho.domain,
      primeMinister: busho
    };
  });
};

/**
 * 順序当てクイズの問題を生成
 */
export const generateOrderQuiz = (primeMinistersData, count = 5) => {
  const quizzes = [];
  
  // 時代順の定義
  const periodOrder = {
    '戦国時代': 1,
    '戦国時代～安土桃山時代': 2,
    '安土桃山時代': 3,
    '戦国時代～江戸時代': 4,
    '安土桃山時代～江戸時代': 5,
    '江戸時代初期': 6
  };
  
  for (let i = 0; i < count; i++) {
    // 武将を選択（異なる時代から）
    const selected = getRandomItems(primeMinistersData, 3);
    
    // 生年でソート（古い順）
    const correctOrder = [...selected].sort((a, b) => {
      const yearA = parseInt(a.birth);
      const yearB = parseInt(b.birth);
      return yearA - yearB;
    });
    
    // シャッフルした選択肢
    const shuffledOptions = [...selected].sort(() => Math.random() - 0.5);
    
    quizzes.push({
      type: 'order',
      question: '次の武将を活躍した順（古い順）に並べてください',
      primeMinistersList: shuffledOptions,
      correctOrder: correctOrder.map(pm => pm.id)
    });
  }
  
  return quizzes;
};

/**
 * クイズセットを生成
 */
export const generateQuizSet = (primeMinistersData, quizType, questionCount, frequency = 'all') => {
  // 頻出度でフィルター
  let filtered = primeMinistersData;
  if (frequency === 'high') {
    filtered = primeMinistersData.filter(pm => pm.examFrequency === 'high');
  }
  
  // データが不足している場合は使用可能なデータで生成
  if (filtered.length === 0) {
    filtered = primeMinistersData;
  }
  
  switch (quizType) {
    case 'name':
      return generateNameQuiz(filtered, Math.min(questionCount, filtered.length));
    case 'achievement':
      return generateAchievementQuiz(filtered, Math.min(questionCount, filtered.length));
    case 'order':
      return generateOrderQuiz(filtered, Math.min(questionCount, 10)); // 順序問題は最大10問
    case 'mixed':
      // ミックス：順序当て1問 + 残りを武将当てと本拠地当てで均等に分配
      const orderQuizCount = 1; // 順序当ては1問
      const remainingCount = questionCount - orderQuizCount;
      const nameCount = Math.ceil(remainingCount / 2);
      const achievementCount = remainingCount - nameCount;
      
      return [
        ...generateNameQuiz(filtered, Math.min(nameCount, filtered.length)),
        ...generateAchievementQuiz(filtered, Math.min(achievementCount, filtered.length)),
        ...generateOrderQuiz(filtered, orderQuizCount)
      ].sort(() => Math.random() - 0.5);
    default:
      return generateNameQuiz(filtered, Math.min(questionCount, filtered.length));
  }
};
