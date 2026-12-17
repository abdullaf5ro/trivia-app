import type { TriviaQuestion } from '../data/questions';
import { decodeHtml } from '../utils/decodeHtml';

// 5 multiple-choice questions, category 21 = Sports, any difficulty.
export const QUESTIONS_URL = 'https://opentdb.com/api.php?amount=5&category=21&type=multiple';

const TIMEOUT_MS = 10_000;

// An error whose message is short and safe to show on screen.
export class QuestionsError extends Error {}

type ApiResponse = {
  response_code: number;
  results?: TriviaQuestion[];
};

// Open Trivia DB's own status codes (https://opentdb.com/api_config.php).
const RESPONSE_CODE_MESSAGES: Record<number, string> = {
  1: 'Not enough questions available right now.',
  2: 'The question request was not accepted.',
  3: 'The question server lost track of this session.',
  4: 'The question server ran out of new questions.',
  5: 'Server busy, too many requests. Wait 5 seconds and try again.',
};

export async function fetchSportsQuestions(): Promise<TriviaQuestion[]> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  let response: Response;
  try {
    response = await fetch(QUESTIONS_URL, { signal: controller.signal });
  } catch {
    throw new QuestionsError(
      controller.signal.aborted
        ? 'The question server took too long to answer.'
        : 'No internet connection. Check your Wi-Fi or mobile data.',
    );
  } finally {
    clearTimeout(timer);
  }

  // The server allows one request every 5 seconds and answers 429 when asked too often.
  if (response.status === 429) throw new QuestionsError(RESPONSE_CODE_MESSAGES[5]);
  if (!response.ok) throw new QuestionsError(`The question server had a problem (error ${response.status}).`);

  let data: ApiResponse;
  try {
    data = await response.json();
  } catch {
    throw new QuestionsError('The question server sent something unreadable.');
  }

  if (data.response_code !== 0) {
    throw new QuestionsError(
      RESPONSE_CODE_MESSAGES[data.response_code] ?? `The question server said no (code ${data.response_code}).`,
    );
  }
  if (!data.results || data.results.length === 0) {
    throw new QuestionsError(RESPONSE_CODE_MESSAGES[1]);
  }

  return data.results.map((q) => ({
    ...q,
    category: decodeHtml(q.category),
    question: decodeHtml(q.question),
    correct_answer: decodeHtml(q.correct_answer),
    incorrect_answers: q.incorrect_answers.map(decodeHtml),
  }));
}
