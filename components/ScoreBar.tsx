import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme';

type Props = {
  score: number;
  total: number;
  // 1-based question number shown as "Question 3 of 5". Leave out on the results screen.
  questionNumber?: number;
};

export default function ScoreBar({ score, total, questionNumber }: Props) {
  return (
    <View style={styles.bar}>
      <Text style={styles.progress}>
        {questionNumber ? `Question ${questionNumber} of ${total}` : 'Full time'}
      </Text>
      <View style={styles.scorePill}>
        <Text style={styles.score}>
          Score: {score} / {total}
        </Text>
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
  progress: {
    flexShrink: 1,
    fontSize: 18,
    fontWeight: '800',
    color: colors.onPitch,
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
