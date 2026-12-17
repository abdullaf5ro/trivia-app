import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { Category, Strings } from '../data/strings';
import { colors } from '../theme';

type Props = {
  t: Strings;
  rtl?: boolean;
  onPick: (category: Category) => void;
  onPickAi: () => void;
  onChangeLanguage: () => void;
  userEmail?: string;
  onSignOut: () => void;
};

// Shown after login, and again from "Change category" on the result screen.
export default function CategoryPicker({ t, rtl = false, onPick, onPickAi, onChangeLanguage, userEmail, onSignOut }: Props) {
  const options: { id: Category; label: string }[] = [
    { id: 'sports', label: t.categorySports },
    { id: 'history', label: t.categoryHistory },
  ];

  return (
    <View style={styles.wrapper}>
      <View style={styles.card}>
        <Text style={[styles.title, rtl && styles.rtl]}>{t.chooseCategory}</Text>
        {userEmail ? <Text style={[styles.user, rtl && styles.rtl]}>{t.signedInAs(userEmail)}</Text> : null}
      </View>

      {options.map((option) => (
        <Pressable
          key={option.id}
          onPress={() => onPick(option.id)}
          accessibilityRole="button"
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}
        >
          <Text style={[styles.buttonLabel, rtl && styles.rtl]}>{option.label}</Text>
        </Pressable>
      ))}

      <Pressable
        onPress={onPickAi}
        accessibilityRole="button"
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      >
        <Text style={[styles.buttonLabel, rtl && styles.rtl]}>{t.aiMode}</Text>
      </Pressable>

      <Pressable
        onPress={onChangeLanguage}
        accessibilityRole="button"
        style={({ pressed }) => [styles.secondary, pressed && styles.pressed]}
      >
        <Text style={[styles.secondaryLabel, rtl && styles.rtl]}>{t.changeLanguage}</Text>
      </Pressable>

      <Pressable onPress={onSignOut} accessibilityRole="button" style={styles.link}>
        <Text style={[styles.linkLabel, rtl && styles.rtl]}>{t.signOut}</Text>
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
    borderBottomWidth: 6,
    borderBottomColor: colors.accent,
  },
  title: {
    fontSize: 24,
    fontWeight: '900',
    color: colors.text,
    textAlign: 'center',
  },
  user: {
    marginTop: 8,
    fontSize: 15,
    fontWeight: '700',
    color: colors.textMuted,
    textAlign: 'center',
  },
  rtl: {
    writingDirection: 'rtl',
  },
  link: {
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  linkLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.onPitch,
    textDecorationLine: 'underline',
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
