import type { TriviaQuestion } from '../data/questions';

const NEEDED = 5;

// Get one JSON value out of the AI's reply. Clean JSON parses straight away. If the model
// added extra words or ```json fences, we look for the JSON inside. Returns undefined if none.
function extractJson(reply: string): unknown {
  const text = reply.trim();
  const candidates: string[] = [text];

  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenced) candidates.push(fenced[1].trim());

  const start = text.search(/[[{]/);
  const end = Math.max(text.lastIndexOf(']'), text.lastIndexOf('}'));
  if (start !== -1 && end > start) candidates.push(text.slice(start, end + 1));

  for (const candidate of candidates) {
    try {
      return JSON.parse(candidate);
    } catch {
      // try the next candidate
    }
  }
  return undefined;
}

// Accept the shape we asked for ({ results: [...] }) or a bare array of questions.
function listOf(value: unknown): unknown[] | null {
  if (Array.isArray(value)) return value;
  if (value && typeof value === 'object') {
    const obj = value as Record<string, unknown>;
    if (Array.isArray(obj.results)) return obj.results;
    if (Array.isArray(obj.questions)) return obj.questions;
  }
  return null;
}

// Check one question. Returns null if anything is missing or wrong.
function toQuestion(item: unknown, topic: string): TriviaQuestion | null {
  if (!item || typeof item !== 'object') return null;
  const q = item as Record<string, unknown>;

  const question = typeof q.question === 'string' ? q.question.trim() : '';
  const correct = typeof q.correct_answer === 'string' ? q.correct_answer.trim() : '';
  const wrong = Array.isArray(q.incorrect_answers)
    ? q.incorrect_answers.filter((a): a is string => typeof a === 'string').map((a) => a.trim())
    : [];

  // One right answer and exactly three different wrong ones.
  const allAnswers = new Set([correct, ...wrong]);
  if (!question || !correct || wrong.length !== 3 || allAnswers.size !== 4 || wrong.some((a) => !a)) {
    return null;
  }

  const difficulty = q.difficulty === 'easy' || q.difficulty === 'hard' ? q.difficulty : 'medium';
  return {
    category: topic,
    type: 'multiple',
    difficulty,
    question,
    correct_answer: correct,
    incorrect_answers: wrong,
  };
}

// Turn the AI's reply into exactly 5 questions, or null if we cannot.
export function parseAiQuestions(reply: string, topic: string): TriviaQuestion[] | null {
  const items = listOf(extractJson(reply));
  if (!items) return null;

  const questions = items
    .map((item) => toQuestion(item, topic))
    .filter((q): q is TriviaQuestion => q !== null);

  return questions.length >= NEEDED ? questions.slice(0, NEEDED) : null;
}
