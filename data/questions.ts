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
