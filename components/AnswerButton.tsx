import { Pressable, StyleSheet, Text } from 'react-native';

import type { Strings } from '../data/strings';
import { colors } from '../theme';

// idle: not answered yet. correct: the right answer (shown after any pick).
// wrong: the answer the player picked, if it was wrong. dimmed: every other answer after a pick.
export type AnswerState = 'idle' | 'correct' | 'wrong' | 'dimmed';

type Props = {
  label: string;
  state: AnswerState;
  disabled: boolean;
  t: Strings;
  rtl?: boolean;
  onPress: () => void;
};

export default function AnswerButton({ label, state, disabled, t, rtl = false, onPress }: Props) {
  const filled = state === 'correct' || state === 'wrong';

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      accessibilityLabel={
        state === 'correct' ? `${label}${t.correctAnswerA11y}` : state === 'wrong' ? `${label}${t.wrongA11y}` : label
      }
      style={({ pressed }) => [
        styles.button,
        state === 'correct' && styles.correct,
        state === 'wrong' && styles.wrong,
        state === 'dimmed' && styles.dimmed,
        pressed && !disabled && styles.pressed,
      ]}
    >
      <Text style={[styles.label, filled && styles.labelOnColor, rtl && styles.rtl]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: '100%',
    minHeight: 60,
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 14,
    backgroundColor: colors.card,
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: 'transparent',
  },
  pressed: {
    borderColor: colors.accent,
    transform: [{ scale: 0.98 }],
  },
  correct: {
    backgroundColor: colors.correct,
  },
  wrong: {
    backgroundColor: colors.wrong,
  },
  dimmed: {
    opacity: 0.55,
  },
  label: {
    fontSize: 19,
    fontWeight: '700',
    color: colors.text,
    textAlign: 'center',
  },
  labelOnColor: {
    color: colors.onPitch,
  },
  rtl: {
    writingDirection: 'rtl',
  },
});
