import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { Strings } from '../data/strings';
import { colors } from '../theme';

type Props = {
  score: number;
  total: number;
  t: Strings;
  // Whether this game's score has been saved to Supabase.
  saveStatus?: 'saving' | 'saved' | 'failed';
  onPlayAgain: () => void;
  onChangeCategory: () => void;
  onChangeLanguage: () => void;
};

function verdict(score: number, total: number, t: Strings): string {
  if (score === total) return t.verdictPerfect;
  if (score >= total * 0.6) return t.verdictGreat;
  if (score > 0) return t.verdictGood;
  return t.verdictTough;
}

export default function ResultCard({
  score,
  total,
  t,
  saveStatus,
  onPlayAgain,
  onChangeCategory,
  onChangeLanguage,
}: Props) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.card}>
        <Text style={styles.title}>{t.finalScore}</Text>
        <Text style={styles.score} accessibilityLabel={t.outOf(score, total)}>
          {score} / {total}
        </Text>
        <Text style={styles.verdict}>{verdict(score, total, t)}</Text>
        {saveStatus && (
          <Text
            style={[styles.saveStatus, saveStatus === 'failed' && styles.saveFailed]}
            accessibilityLiveRegion="polite"
          >
            {saveStatus === 'saving' ? t.scoreSaving : saveStatus === 'saved' ? t.scoreSaved : t.scoreNotSaved}
          </Text>
        )}
      </View>

      <Pressable
        onPress={onPlayAgain}
        accessibilityRole="button"
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      >
        <Text style={styles.buttonLabel}>{t.playAgain}</Text>
      </Pressable>

      <Pressable
        onPress={onChangeCategory}
        accessibilityRole="button"
        style={({ pressed }) => [styles.secondary, pressed && styles.pressed]}
      >
        <Text style={styles.secondaryLabel}>{t.changeCategory}</Text>
      </Pressable>

      <Pressable
        onPress={onChangeLanguage}
        accessibilityRole="button"
        style={({ pressed }) => [styles.secondary, pressed && styles.pressed]}
      >
        <Text style={styles.secondaryLabel}>{t.changeLanguage}</Text>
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
  saveStatus: {
    marginTop: 12,
    fontSize: 15,
    fontWeight: '700',
    color: colors.textMuted,
    textAlign: 'center',
  },
  saveFailed: {
    color: colors.wrong,
  },
  button: {
    width: '100%',
    minHeight: 60,
    borderRadius: 14,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondary: {
    width: '100%',
    minHeight: 52,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: colors.onPitch,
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
  secondaryLabel: {
    fontSize: 17,
    fontWeight: '800',
    color: colors.onPitch,
  },
});
