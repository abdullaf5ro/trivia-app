import type { TriviaQuestion } from './questions';

// 5 History questions written by the AI model GLM 5.3 (z-ai/glm-5.3:free via OpenRouter)
// on 2026-12-14, then fact-checked by hand. Same shape as Open Trivia DB.
// Not used by the game yet. The English and Arabic lists are in the same order,
// so historyQuestions[i] and historyQuestionsAr[i] are the same question.

export const historyQuestions: TriviaQuestion[] = [
  // Source: Encyclopaedia Britannica: World War II
  {
    category: 'History',
    type: 'multiple',
    difficulty: 'easy',
    question: 'In which year did World War II end?',
    correct_answer: '1945',
    incorrect_answers: [
      '1918',
      '1939',
      '1941'
    ]
  },
  // Source: Encyclopaedia Britannica: George Washington
  {
    category: 'History',
    type: 'multiple',
    difficulty: 'easy',
    question: 'Who was the first President of the United States?',
    correct_answer: 'George Washington',
    incorrect_answers: [
      'Thomas Jefferson',
      'John Adams',
      'Benjamin Franklin'
    ]
  },
  // Source: Encyclopaedia Britannica: Titanic
  {
    category: 'History',
    type: 'multiple',
    difficulty: 'medium',
    question: 'In which year did the ocean liner Titanic sink on her maiden voyage?',
    correct_answer: '1912',
    incorrect_answers: [
      '1905',
      '1918',
      '1922'
    ]
  },
  // Source: Encyclopaedia Britannica: Machu Picchu
  {
    category: 'History',
    type: 'multiple',
    difficulty: 'medium',
    question: 'Which civilization built the city of Machu Picchu in Peru?',
    correct_answer: 'The Inca civilization',
    incorrect_answers: [
      'The Aztec civilization',
      'The Maya civilization',
      'The Olmec civilization'
    ]
  },
  // Source: Encyclopaedia Britannica: Magna Carta
  {
    category: 'History',
    type: 'multiple',
    difficulty: 'hard',
    question: 'In which year did King John seal the Magna Carta in England?',
    correct_answer: '1215',
    incorrect_answers: [
      '1066',
      '1315',
      '1415'
    ]
  },
];

export const historyQuestionsAr: TriviaQuestion[] = [
  // Source: Encyclopaedia Britannica: World War II
  {
    category: 'التاريخ',
    type: 'multiple',
    difficulty: 'easy',
    question: 'في أي عام انتهت الحرب العالمية الثانية؟',
    correct_answer: '١٩٤٥',
    incorrect_answers: [
      '١٩١٨',
      '١٩٣٩',
      '١٩٤١'
    ]
  },
  // Source: Encyclopaedia Britannica: George Washington
  {
    category: 'التاريخ',
    type: 'multiple',
    difficulty: 'easy',
    question: 'من كان أول رئيس للولايات المتحدة؟',
    correct_answer: 'جورج واشنطن',
    incorrect_answers: [
      'توماس جيفرسون',
      'جون آدمز',
      'بنجامين فرانكلين'
    ]
  },
  // Source: Encyclopaedia Britannica: Titanic
  {
    category: 'التاريخ',
    type: 'multiple',
    difficulty: 'medium',
    question: 'في أي عام غرقت السفينة تايتانيك في رحلتها الأولى؟',
    correct_answer: '١٩١٢',
    incorrect_answers: [
      '١٩٠٥',
      '١٩١٨',
      '١٩٢٢'
    ]
  },
  // Source: Encyclopaedia Britannica: Machu Picchu
  {
    category: 'التاريخ',
    type: 'multiple',
    difficulty: 'medium',
    question: 'أي حضارة بنت مدينة ماشو بيتشو في بيرو؟',
    correct_answer: 'حضارة الإنكا',
    incorrect_answers: [
      'حضارة الأزتيك',
      'حضارة المايا',
      'حضارة الأولمك'
    ]
  },
  // Source: Encyclopaedia Britannica: Magna Carta
  {
    category: 'التاريخ',
    type: 'multiple',
    difficulty: 'hard',
    question: 'في أي عام ختم الملك جون وثيقة الماغنا كارتا (العهد الأعظم) في إنجلترا؟',
    correct_answer: '١٢١٥',
    incorrect_answers: [
      '١٠٦٦',
      '١٣١٥',
      '١٤١٥'
    ]
  },
];
