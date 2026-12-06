import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme';

type Props = {
  score: number;
  total: number;
  onPlayAgain: () => void;
};

function verdict(score: number, total: number): string {
  if (score === total) return 'Perfect game! 🏆';
  if (score >= total * 0.6) return 'Great match!';
  if (score > 0) return 'Good effort!';
  return 'Tough day on the pitch.';
}

export default function ResultCard({ score, total, onPlayAgain }: Props) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.card}>
        <Text style={styles.title}>Final score</Text>
        <Text style={styles.score} accessibilityLabel={`${score} out of ${total}`}>
          {score} / {total}
        </Text>
        <Text style={styles.verdict}>{verdict(score, total)}</Text>
      </View>

      <Pressable
        onPress={onPlayAgain}
        accessibilityRole="button"
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      >
        <Text style={styles.buttonLabel}>Play again</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: 16,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 18,
    paddingVertical: 32,
    paddingHorizontal: 22,
    alignItems: 'center',
    borderBottomWidth: 6,
    borderBottomColor: colors.accent,
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 1,
    color: colors.textMuted,
    textTransform: 'uppercase',
  },
  score: {
    fontSize: 72,
    fontWeight: '900',
    color: colors.pitch,
    marginVertical: 6,
  },
  verdict: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.text,
    textAlign: 'center',
  },
  button: {
    width: '100%',
    minHeight: 60,
    borderRadius: 14,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
  buttonLabel: {
    fontSize: 20,
    fontWeight: '900',
    color: colors.text,
  },
});
