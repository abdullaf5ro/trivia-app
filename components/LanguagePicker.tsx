import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { Lang } from '../data/strings';
import { colors } from '../theme';

type Props = {
  onPick: (lang: Lang) => void;
};

// Shown first, and again when the player wants to switch language.
// Both labels are shown in their own language so either player can find theirs.
export default function LanguagePicker({ onPick }: Props) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.card}>
        <Text style={styles.title}>Choose your language</Text>
        <Text style={styles.titleAr}>اختر لغتك</Text>
      </View>

      <Pressable
        onPress={() => onPick('en')}
        accessibilityRole="button"
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      >
        <Text style={styles.buttonLabel}>English</Text>
      </Pressable>

      <Pressable
        onPress={() => onPick('ar')}
        accessibilityRole="button"
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      >
        <Text style={styles.buttonLabel}>العربية</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flexGrow: 1,
    justifyContent: 'flex-end',
    gap: 16,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 18,
    paddingVertical: 32,
    paddingHorizontal: 22,
    alignItems: 'center',
    gap: 10,
    borderBottomWidth: 6,
    borderBottomColor: colors.accent,
  },
  title: {
    fontSize: 24,
    fontWeight: '900',
    color: colors.text,
    textAlign: 'center',
  },
  titleAr: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.textMuted,
    textAlign: 'center',
    writingDirection: 'rtl',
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
