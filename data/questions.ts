// Bundled sports questions. English (`questions`) is a backup and is not used by the game,
// which fetches English questions from Open Trivia DB. Arabic (`questionsAr`) is used
// when the player picks Arabic.
// Same shape as one item in the Open Trivia DB API "results" array
// (https://opentdb.com/api.php?amount=5&category=21&type=multiple),
// so these can later be replaced with questions fetched from the internet.
export type TriviaQuestion = {
  category: string;
  type: 'multiple';
  difficulty: 'easy' | 'medium' | 'hard';
  question: string;
  correct_answer: string;
  incorrect_answers: string[];
};

export const questions: TriviaQuestion[] = [
  {
    category: 'Sports',
    type: 'multiple',
    difficulty: 'easy',
    question: 'How many players does each team have on the pitch in a football (soccer) match?',
    correct_answer: '11',
    incorrect_answers: ['9', '10', '12'],
  },
  {
    category: 'Sports',
    type: 'multiple',
    difficulty: 'easy',
    question: 'In which sport would you perform a slam dunk?',
    correct_answer: 'Basketball',
    incorrect_answers: ['Volleyball', 'Tennis', 'Handball'],
  },
  {
    category: 'Sports',
    type: 'multiple',
    difficulty: 'medium',
    question: 'Which country won the first ever FIFA World Cup in 1930?',
    correct_answer: 'Uruguay',
    incorrect_answers: ['Brazil', 'Argentina', 'Italy'],
  },
  {
    category: 'Sports',
    type: 'multiple',
    difficulty: 'easy',
    question: 'How many rings are on the Olympic flag?',
    correct_answer: '5',
    incorrect_answers: ['4', '6', '7'],
  },
  {
    category: 'Sports',
    type: 'multiple',
    difficulty: 'medium',
    question: 'Which tennis Grand Slam tournament is played on grass?',
    correct_answer: 'Wimbledon',
    incorrect_answers: ['US Open', 'French Open', 'Australian Open'],
  },
];

// Arabic version of the same 5 questions, used when the player picks Arabic.
// Open Trivia DB has no Arabic questions, so this set is the Arabic source.
export const questionsAr: TriviaQuestion[] = [
  {
    category: 'الرياضة',
    type: 'multiple',
    difficulty: 'easy',
    question: 'كم عدد اللاعبين في كل فريق داخل الملعب في مباراة كرة القدم؟',
    correct_answer: '11',
    incorrect_answers: ['9', '10', '12'],
  },
  {
    category: 'الرياضة',
    type: 'multiple',
    difficulty: 'easy',
    question: 'في أي رياضة تُنفَّذ ضربة "السلام دانك"؟',
    correct_answer: 'كرة السلة',
    incorrect_answers: ['الكرة الطائرة', 'التنس', 'كرة اليد'],
  },
  {
    category: 'الرياضة',
    type: 'multiple',
    difficulty: 'medium',
    question: 'أي دولة فازت بأول كأس عالم لكرة القدم عام 1930؟',
    correct_answer: 'الأوروغواي',
    incorrect_answers: ['البرازيل', 'الأرجنتين', 'إيطاليا'],
  },
  {
    category: 'الرياضة',
    type: 'multiple',
    difficulty: 'easy',
    question: 'كم عدد الحلقات الموجودة على علم الألعاب الأولمبية؟',
    correct_answer: '5',
    incorrect_answers: ['4', '6', '7'],
  },
  {
    category: 'الرياضة',
    type: 'multiple',
    difficulty: 'medium',
    question: 'أي بطولة من بطولات الغراند سلام في التنس تُقام على العشب؟',
    correct_answer: 'ويمبلدون',
    incorrect_answers: ['بطولة الولايات المتحدة المفتوحة', 'بطولة فرنسا المفتوحة', 'بطولة أستراليا المفتوحة'],
  },
];
