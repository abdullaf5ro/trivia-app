import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import AnswerButton, { AnswerState } from './components/AnswerButton';
import QuestionCard from './components/QuestionCard';
import ResultCard from './components/ResultCard';
import ScoreBar from './components/ScoreBar';
import { questions, TriviaQuestion } from './data/questions';
import { colors } from './theme';
import { shuffle } from './utils/shuffle';

type Round = TriviaQuestion & { answers: string[] };

// Mix the correct answer in with the wrong ones, in a random order.
function buildRounds(): Round[] {
  return questions.map((q) => ({
    ...q,
    answers: shuffle([q.correct_answer, ...q.incorrect_answers]),
  }));
}

export default function App() {
  const [rounds, setRounds] = useState<Round[]>(buildRounds);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);

  const total = rounds.length;
  const round = rounds[index];
  const answered = picked !== null;
  const isCorrect = answered && picked === round.correct_answer;
  const isLast = index === total - 1;

  function handlePick(answer: string) {
    if (answered) return; // buttons are locked after the first tap
    setPicked(answer);
    if (answer === round.correct_answer) setScore((s) => s + 1);
  }

  function handleNext() {
    if (isLast) {
      setFinished(true);
    } else {
      setIndex((i) => i + 1);
      setPicked(null);
    }
  }

  function handlePlayAgain() {
    setRounds(buildRounds()); // reshuffle the answers for the new game
    setIndex(0);
    setScore(0);
    setPicked(null);
    setFinished(false);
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
        <ScrollView contentContainerStyle={styles.screen} bounces={false}>
          {/* Top: always-visible score and progress (read-only, nothing to tap up here) */}
          <ScoreBar score={score} total={total} questionNumber={finished ? undefined : index + 1} />

          {finished ? (
            <View style={styles.bottom}>
              <ResultCard score={score} total={total} onPlayAgain={handlePlayAgain} />
            </View>
          ) : (
            <>
              <View style={styles.middle}>
                <QuestionCard category={round.category} question={round.question} />
              </View>

              {/* Bottom half: everything you tap, within reach of one thumb */}
              <View style={styles.bottom}>
                <View style={styles.feedbackRow}>
                  {answered && (
                    <View
                      style={[styles.feedbackPill, { backgroundColor: isCorrect ? colors.correct : colors.wrong }]}
                    >
                      <Text style={styles.feedback} accessibilityLiveRegion="polite">
                        {isCorrect ? 'Correct!' : 'Wrong!'}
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
                      <Text style={styles.nextLabel}>{isLast ? 'See result' : 'Next'}</Text>
                    </Pressable>
                  )}
                </View>
              </View>
            </>
          )}
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.pitch,
  },
  screen: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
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
