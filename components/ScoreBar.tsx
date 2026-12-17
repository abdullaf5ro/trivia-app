import { StyleSheet, Text, View } from 'react-native';

import type { Strings } from '../data/strings';
import { colors } from '../theme';

type Props = {
  score: number;
  total: number;
  t: Strings;
  rtl?: boolean;
  // 1-based question number shown as "Question 3 of 5". Leave out on the results screen.
  questionNumber?: number;
};

export default function ScoreBar({ score, total, t, rtl = false, questionNumber }: Props) {
  return (
    <View style={[styles.bar, rtl && styles.barRtl]}>
      <Text style={[styles.progress, rtl && styles.rtl]}>
        {questionNumber ? t.questionOf(questionNumber, total) : t.fullTime}
      </Text>
      <View style={styles.scorePill}>
        <Text style={styles.score}>{t.score(score, total)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  // In Arabic the progress text sits on the right and the score pill on the left.
  barRtl: {
    flexDirection: 'row-reverse',
  },
  progress: {
    flexShrink: 1,
    fontSize: 18,
    fontWeight: '800',
    color: colors.onPitch,
  },
  rtl: {
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  scorePill: {
    backgroundColor: colors.accent,
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  score: {
    fontSize: 18,
    fontWeight: '900',
    color: colors.text,
  },
});
