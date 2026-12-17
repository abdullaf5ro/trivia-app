import { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import type { AiErrorKind, Strings } from '../data/strings';
import { colors } from '../theme';

type Props = {
  t: Strings;
  rtl?: boolean;
  // 'form' = type a topic. 'loading' = waiting for the AI. 'error' = the AI could not help.
  face: 'form' | 'loading' | 'error';
  errorKind?: AiErrorKind;
  errorStatus?: number;
  onQuizMe: (topic: string) => void;
  onRetry: () => void;
  onBack: () => void;
};

// The three faces of AI mode: the topic form, the loading card, and the error card.
export default function AiModePanel({ t, rtl = false, face, errorKind, errorStatus, onQuizMe, onRetry, onBack }: Props) {
  const [topic, setTopic] = useState('');
  const canStart = topic.trim().length > 0;

  if (face === 'loading') {
    return (
      <View style={styles.wrapper}>
        <View style={styles.card}>
          <ActivityIndicator size="large" color={colors.pitch} />
          <Text style={[styles.text, rtl && styles.rtl]} accessibilityLiveRegion="polite">
            {t.aiWriting}
          </Text>
        </View>
      </View>
    );
  }

  if (face === 'error') {
    return (
      <View style={styles.wrapper}>
        <View style={styles.card}>
          <Text style={[styles.title, rtl && styles.rtl]}>{t.aiErrorTitle}</Text>
          <Text style={[styles.text, rtl && styles.rtl]} accessibilityLiveRegion="polite">
            {t.aiErrors[errorKind ?? 'server']}
          </Text>
          {errorStatus !== undefined && <Text style={styles.code}>{t.aiStatusCode(errorStatus)}</Text>}
        </View>
        <Pressable onPress={onRetry} accessibilityRole="button" style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
          <Text style={styles.buttonLabel}>{t.tryAgain}</Text>
        </Pressable>
        <Pressable onPress={onBack} accessibilityRole="button" style={styles.link}>
          <Text style={styles.linkLabel}>{t.aiBack}</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.wrapper}>
      <View style={styles.card}>
        <Text style={[styles.title, rtl && styles.rtl]}>{t.aiTitle}</Text>
        <Text style={[styles.label, rtl && styles.rtl]}>{t.aiTopicLabel}</Text>
        <TextInput
          value={topic}
          onChangeText={setTopic}
          placeholder={t.aiTopicPlaceholder}
          placeholderTextColor={colors.textMuted}
          maxLength={80}
          returnKeyType="go"
          onSubmitEditing={() => canStart && onQuizMe(topic.trim())}
          accessibilityLabel={t.aiTopicLabel}
          style={[styles.input, rtl && styles.rtl]}
        />
      </View>

      <Pressable
        onPress={() => onQuizMe(topic.trim())}
        disabled={!canStart}
        accessibilityRole="button"
        accessibilityState={{ disabled: !canStart }}
        style={({ pressed }) => [styles.button, !canStart && styles.disabled, pressed && styles.pressed]}
      >
        <Text style={styles.buttonLabel}>{t.aiQuizMe}</Text>
      </Pressable>

      <Pressable onPress={onBack} accessibilityRole="button" style={styles.link}>
        <Text style={styles.linkLabel}>{t.aiBack}</Text>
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
    gap: 14,
    borderBottomWidth: 6,
    borderBottomColor: colors.accent,
  },
  title: {
    fontSize: 22,
    fontWeight: '900',
    color: colors.text,
    textAlign: 'center',
  },
  label: {
    alignSelf: 'stretch',
    fontSize: 15,
    fontWeight: '700',
    color: colors.textMuted,
  },
  text: {
    fontSize: 19,
    fontWeight: '700',
    color: colors.text,
    textAlign: 'center',
  },
  code: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textMuted,
  },
  input: {
    alignSelf: 'stretch',
    minHeight: 52,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.pitchLine,
    paddingHorizontal: 14,
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
  },
  rtl: {
    writingDirection: 'rtl',
    textAlign: 'right',
  },
  button: {
    width: '100%',
    minHeight: 60,
    borderRadius: 14,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: {
    opacity: 0.5,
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
});
