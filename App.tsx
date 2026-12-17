import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import type { Session } from '@supabase/supabase-js';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { AiError, generateAiQuestions } from './api/openRouter';
import { fetchSportsQuestions, QuestionsError } from './api/openTriviaDb';
import AiModePanel from './components/AiModePanel';
import AnswerButton, { AnswerState } from './components/AnswerButton';
import CategoryPicker from './components/CategoryPicker';
import LanguagePicker from './components/LanguagePicker';
import LoginForm from './components/LoginForm';
import QuestionCard from './components/QuestionCard';
import ResultCard from './components/ResultCard';
import ScoreBar from './components/ScoreBar';
import { historyQuestions, historyQuestionsAr } from './data/historyQuestions';
import { questionsAr, type TriviaQuestion } from './data/questions';
import { strings, type Category, type Lang } from './data/strings';
import { saveGameResult } from './lib/gameResults';
import { supabase } from './lib/supabase';
import { colors } from './theme';
import { shuffle } from './utils/shuffle';

type Round = TriviaQuestion & { answers: string[] };

// Mix the correct answer in with the wrong ones, in a random order.
function buildRounds(questions: TriviaQuestion[]): Round[] {
  return questions.map((q) => ({
    ...q,
    answers: shuffle([q.correct_answer, ...q.incorrect_answers]),
  }));
}

export default function App() {
  // null until the player picks a language on the first screen.
  const [lang, setLang] = useState<Lang | null>(null);
  // null until the player picks a category (shown right after the language).
  const [category, setCategory] = useState<Category | null>(null);
  const [rounds, setRounds] = useState<Round[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);
  // Saving the finished game's score to Supabase.
  const [saveStatus, setSaveStatus] = useState<'saving' | 'saved' | 'failed' | undefined>(undefined);
  // Counts game starts, so an old, slow answer can't overwrite a newer game.
  const requestId = useRef(0);
  // AI mode: on while the player is on the AI screen (no sports/history category is picked).
  const [aiMode, setAiMode] = useState(false);
  const [aiTopic, setAiTopic] = useState('');
  const [aiError, setAiError] = useState<AiError | null>(null);

  // Supabase login. authReady is false until we know whether a saved login exists.
  const [session, setSession] = useState<Session | null>(null);
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    supabase.auth
      .getSession()
      .then(({ data }) => setSession(data.session))
      .finally(() => setAuthReady(true));
    // Fires on log in, log out and token refresh.
    const { data } = supabase.auth.onAuthStateChange((_event, newSession) => setSession(newSession));
    return () => data.subscription.unsubscribe();
  }, []);

  async function signOut() {
    changeCategory(); // leave any game in progress
    await supabase.auth.signOut();
  }

  // Where each game's 5 questions come from:
  // Sports, English: new questions from Open Trivia DB. Sports, Arabic: the bundled Arabic set.
  // History: the bundled set in data/historyQuestions.ts, in either language.
  // Bundled sets are shuffled so the question order changes every game.
  function loadQuestions(chosenLang: Lang, chosenCategory: Category): Promise<TriviaQuestion[]> | TriviaQuestion[] {
    if (chosenCategory === 'history') {
      return shuffle(chosenLang === 'ar' ? historyQuestionsAr : historyQuestions);
    }
    return chosenLang === 'ar' ? shuffle(questionsAr) : fetchSportsQuestions();
  }

  // Start a fresh game in the chosen language and category.
  async function startGame(chosenLang: Lang, chosenCategory: Category) {
    const id = ++requestId.current;
    setLang(chosenLang);
    setCategory(chosenCategory);
    setLoading(true);
    setError(null);
    setRounds([]);
    setIndex(0);
    setScore(0);
    setPicked(null);
    setFinished(false);
    setSaveStatus(undefined);
    try {
      const questions = await loadQuestions(chosenLang, chosenCategory);
      if (id === requestId.current) setRounds(buildRounds(questions));
    } catch (e) {
      if (id === requestId.current) {
        setError(e instanceof QuestionsError ? e.message : 'Something went wrong loading the questions.');
      }
    } finally {
      if (id === requestId.current) setLoading(false);
    }
  }

  // After picking a language, show the category picker.
  function pickLanguage(chosen: Lang) {
    setLang(chosen);
    setCategory(null);
  }

  // Open the AI mode screen (type a topic). No Supabase save for AI games.
  function pickAi() {
    setAiMode(true);
    setAiError(null);
  }

  // Ask the AI for 5 questions about a topic, then start the game.
  async function startAiGame(topic: string) {
    const id = ++requestId.current;
    setAiTopic(topic);
    setLoading(true);
    setAiError(null);
    setRounds([]);
    setIndex(0);
    setScore(0);
    setPicked(null);
    setFinished(false);
    setSaveStatus(undefined);
    try {
      const questions = await generateAiQuestions(topic, lang ?? 'en');
      if (id === requestId.current) setRounds(buildRounds(questions));
    } catch (e) {
      if (id === requestId.current) setAiError(e instanceof AiError ? e : new AiError('server'));
    } finally {
      if (id === requestId.current) setLoading(false);
    }
  }

  // Back to the category picker, keeping the language. Cancels any request still in flight.
  function changeCategory() {
    ++requestId.current;
    setCategory(null);
    setAiMode(false);
    setAiError(null);
    setLoading(false);
    setError(null);
    setRounds([]);
    setIndex(0);
    setScore(0);
    setPicked(null);
    setFinished(false);
    setSaveStatus(undefined);
  }

  // Back to the language picker. Cancels any request still in flight.
  function changeLanguage() {
    ++requestId.current;
    setLang(null);
    setCategory(null);
    setAiMode(false);
    setAiError(null);
    setLoading(false);
    setError(null);
    setRounds([]);
    setIndex(0);
    setScore(0);
    setPicked(null);
    setFinished(false);
    setSaveStatus(undefined);
  }

  const t = strings[lang ?? 'en'];
  const rtl = lang === 'ar';

  const total = rounds.length;
  const round = rounds[index];
  const answered = picked !== null;
  const isCorrect = answered && picked === round?.correct_answer;
  const isLast = index === total - 1;

  function handlePick(answer: string) {
    if (answered) return; // buttons are locked after the first tap
    setPicked(answer);
    if (answer === round.correct_answer) setScore((s) => s + 1);
  }

  function handleNext() {
    if (isLast) {
      setFinished(true);
      if (lang && category) {
        const id = requestId.current;
        setSaveStatus('saving');
        saveGameResult({ category, language: lang, score, total }).then((ok) => {
          // Ignore the answer if the player already started another game.
          if (id === requestId.current) setSaveStatus(ok ? 'saved' : 'failed');
        });
      }
    } else {
      setIndex((i) => i + 1);
      setPicked(null);
    }
  }

  function handlePlayAgain() {
    if (aiMode) startAiGame(aiTopic); // new AI game, same topic
    else if (lang && category) startGame(lang, category); // new game, same language and category
  }

  function stateFor(answer: string): AnswerState {
    if (!answered) return 'idle';
    if (answer === round.correct_answer) return 'correct';
    if (answer === picked) return 'wrong';
    return 'dimmed';
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safe} edges={['top', 'bottom', 'left', 'right']}>
        <StatusBar style="light" />
        <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.screen} bounces={false} keyboardShouldPersistTaps="handled">
          {lang === null ? (
            <LanguagePicker onPick={pickLanguage} />
          ) : !authReady ? (
            <View style={styles.statusWrap}>
              <View style={styles.statusCard}>
                <ActivityIndicator size="large" color={colors.pitch} />
              </View>
            </View>
          ) : session === null ? (
            <LoginForm t={t} rtl={rtl} onChangeLanguage={changeLanguage} />
          ) : category === null && !aiMode ? (
            <CategoryPicker
              t={t}
              rtl={rtl}
              onPick={(chosen) => startGame(lang, chosen)}
              onPickAi={pickAi}
              onChangeLanguage={changeLanguage}
              userEmail={session.user.email}
              onSignOut={signOut}
            />
          ) : aiMode && !round ? (
            <AiModePanel
              t={t}
              rtl={rtl}
              face={loading ? 'loading' : aiError ? 'error' : 'form'}
              errorKind={aiError?.kind}
              errorStatus={aiError?.status}
              onQuizMe={startAiGame}
              onRetry={() => startAiGame(aiTopic)}
              onBack={changeCategory}
            />
          ) : loading || error || !round ? (
            <View style={styles.statusWrap}>
              <View style={styles.statusCard}>
                {loading ? (
                  <>
                    <ActivityIndicator size="large" color={colors.pitch} />
                    <Text style={[styles.statusText, rtl && styles.rtl]} accessibilityLiveRegion="polite">
                      {t.loading}
                    </Text>
                  </>
                ) : (
                  <>
                    <Text style={[styles.statusTitle, rtl && styles.rtl]}>{t.couldntLoad}</Text>
                    <Text style={[styles.statusText, rtl && styles.rtl]} accessibilityLiveRegion="polite">
                      {error ?? t.noQuestions}
                    </Text>
                  </>
                )}
              </View>
              {!loading && (
                <Pressable
                  onPress={() => {
                    if (lang && category) startGame(lang, category);
                  }}
                  accessibilityRole="button"
                  style={({ pressed }) => [styles.next, pressed && styles.nextPressed]}
                >
                  <Text style={styles.nextLabel}>{t.tryAgain}</Text>
                </Pressable>
              )}
            </View>
          ) : (
          <>
          {/* Top: always-visible score and progress (read-only, nothing to tap up here) */}
          <ScoreBar
            score={score}
            total={total}
            t={t}
            rtl={rtl}
            questionNumber={finished ? undefined : index + 1}
          />

          {finished ? (
            <View style={styles.bottom}>
              <ResultCard
                score={score}
                total={total}
                t={t}
                saveStatus={saveStatus}
                onPlayAgain={handlePlayAgain}
                onChangeCategory={changeCategory}
                onChangeLanguage={changeLanguage}
              />
            </View>
          ) : (
            <>
              <View style={styles.middle}>
                <QuestionCard category={round.category} question={round.question} rtl={rtl} />
              </View>

              {/* Bottom half: everything you tap, within reach of one thumb */}
              <View style={styles.bottom}>
                <View style={styles.feedbackRow}>
                  {answered && (
                    <View
                      style={[styles.feedbackPill, { backgroundColor: isCorrect ? colors.correct : colors.wrong }]}
                    >
                      <Text style={styles.feedback} accessibilityLiveRegion="polite">
                        {isCorrect ? t.correct : t.wrong}
                      </Text>
                    </View>
                  )}
                </View>

                {round.answers.map((answer) => (
                  <AnswerButton
                    key={answer}
                    label={answer}
                    state={stateFor(answer)}
                    disabled={answered}
                    t={t}
                    rtl={rtl}
                    onPress={() => handlePick(answer)}
                  />
                ))}

                {/* Space is kept for Next so the answers don't jump when it appears */}
                <View style={styles.nextSlot}>
                  {answered && (
                    <Pressable
                      onPress={handleNext}
                      accessibilityRole="button"
                      style={({ pressed }) => [styles.next, pressed && styles.nextPressed]}
                    >
                      <Text style={styles.nextLabel}>{isLast ? t.seeResult : t.next}</Text>
                    </Pressable>
                  )}
                </View>
              </View>
            </>
          )}
          </>
          )}
        </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.pitch,
  },
  flex: {
    flex: 1,
  },
  screen: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
  },
  statusWrap: {
    flexGrow: 1,
    justifyContent: 'flex-end',
    gap: 16,
  },
  statusCard: {
    backgroundColor: colors.card,
    borderRadius: 18,
    paddingVertical: 32,
    paddingHorizontal: 22,
    alignItems: 'center',
    gap: 14,
    borderBottomWidth: 6,
    borderBottomColor: colors.accent,
  },
  statusTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: colors.text,
    textAlign: 'center',
  },
  statusText: {
    fontSize: 19,
    fontWeight: '700',
    color: colors.text,
    textAlign: 'center',
  },
  rtl: {
    writingDirection: 'rtl',
  },
  middle: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingVertical: 20,
  },
  bottom: {
    flexGrow: 1,
    justifyContent: 'flex-end',
    gap: 12,
  },
  feedbackRow: {
    minHeight: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
  feedbackPill: {
    borderRadius: 999,
    paddingVertical: 6,
    paddingHorizontal: 22,
  },
  feedback: {
    fontSize: 26,
    fontWeight: '900',
    color: colors.onPitch,
  },
  nextSlot: {
    minHeight: 60,
    marginTop: 4,
  },
  next: {
    minHeight: 60,
    borderRadius: 14,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
  nextLabel: {
    fontSize: 20,
    fontWeight: '900',
    color: colors.text,
  },
});
