import { useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import type { AuthError } from '@supabase/supabase-js';

import type { Strings } from '../data/strings';
import { supabase, supabaseConfigured } from '../lib/supabase';
import { colors } from '../theme';

type Props = {
  t: Strings;
  rtl?: boolean;
  onChangeLanguage: () => void;
};

// Turn Supabase's error into a short message in the player's language.
function friendlyError(error: AuthError, t: Strings): string {
  switch (error.code) {
    case 'invalid_credentials':
      return t.errInvalidLogin;
    case 'email_not_confirmed':
      return t.errNotConfirmed;
    case 'user_already_exists':
    case 'email_exists':
      return t.errAlreadyExists;
    case 'over_email_send_rate_limit':
      return t.errTooManyEmails;
  }
  if (error.name === 'AuthRetryableFetchError' || /network|fetch/i.test(error.message)) return t.errNoInternet;
  return error.message;
}

// Email + password login with Supabase Auth. "Create account" switches the same form to sign-up.
// When login succeeds, App.tsx notices the new session and moves on to the category screen.
export default function LoginForm({ t, rtl = false, onChangeLanguage }: Props) {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ text: string; ok: boolean } | null>(null);

  async function submit() {
    setMessage(null);
    if (!supabaseConfigured) return setMessage({ text: t.errNotConfigured, ok: false });
    const cleanEmail = email.trim();
    if (!cleanEmail || !password) return setMessage({ text: t.fillBoth, ok: false });
    if (mode === 'signup' && password.length < 6) return setMessage({ text: t.passwordTooShort, ok: false });

    setBusy(true);
    try {
      if (mode === 'signin') {
        const { error } = await supabase.auth.signInWithPassword({ email: cleanEmail, password });
        if (error) setMessage({ text: friendlyError(error, t), ok: false });
      } else {
        const { data, error } = await supabase.auth.signUp({ email: cleanEmail, password });
        if (error) {
          setMessage({ text: friendlyError(error, t), ok: false });
        } else if (!data.session) {
          // Email confirmation is on: the player must click the link in the email first.
          setMessage({ text: t.checkEmail, ok: true });
          setMode('signin');
          setPassword('');
        }
      }
    } catch {
      setMessage({ text: t.errNoInternet, ok: false });
    } finally {
      setBusy(false);
    }
  }

  const align = rtl && styles.rtl;

  return (
    <View style={styles.wrapper}>
      <View style={styles.card}>
        <Text style={[styles.title, align]}>{mode === 'signin' ? t.loginTitle : t.signupTitle}</Text>

        <Text style={[styles.label, align]}>{t.email}</Text>
        <TextInput
          value={email}
          onChangeText={setEmail}
          style={[styles.input, align]}
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="email"
          textContentType="emailAddress"
          keyboardType="email-address"
          returnKeyType="next"
          placeholder="name@example.com"
          placeholderTextColor={colors.textMuted}
          accessibilityLabel={t.email}
        />

        <Text style={[styles.label, align]}>{t.password}</Text>
        <TextInput
          value={password}
          onChangeText={setPassword}
          style={[styles.input, align]}
          secureTextEntry
          autoCapitalize="none"
          autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
          textContentType={mode === 'signin' ? 'password' : 'newPassword'}
          returnKeyType="go"
          onSubmitEditing={submit}
          accessibilityLabel={t.password}
        />

        {message && (
          <Text
            style={[styles.message, { color: message.ok ? colors.correct : colors.wrong }, align]}
            accessibilityLiveRegion="polite"
          >
            {message.text}
          </Text>
        )}
      </View>

      <Pressable
        onPress={submit}
        disabled={busy}
        accessibilityRole="button"
        accessibilityState={{ disabled: busy, busy }}
        style={({ pressed }) => [styles.button, (pressed || busy) && styles.pressed]}
      >
        {busy ? (
          <ActivityIndicator color={colors.text} />
        ) : (
          <Text style={styles.buttonLabel}>{mode === 'signin' ? t.signIn : t.createAccount}</Text>
        )}
      </Pressable>

      <Pressable
        onPress={() => {
          setMode(mode === 'signin' ? 'signup' : 'signin');
          setMessage(null);
        }}
        accessibilityRole="button"
        style={({ pressed }) => [styles.secondary, pressed && styles.pressed]}
      >
        <Text style={[styles.secondaryLabel, align]}>
          {mode === 'signin' ? t.switchToSignup : t.switchToSignin}
        </Text>
      </Pressable>

      <Pressable onPress={onChangeLanguage} accessibilityRole="button" style={styles.link}>
        <Text style={[styles.linkLabel, align]}>{t.changeLanguage}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flexGrow: 1,
    justifyContent: 'flex-end',
    gap: 14,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 18,
    padding: 22,
    gap: 8,
    borderBottomWidth: 6,
    borderBottomColor: colors.accent,
  },
  title: {
    fontSize: 24,
    fontWeight: '900',
    color: colors.text,
    marginBottom: 6,
  },
  label: {
    fontSize: 15,
    fontWeight: '800',
    color: colors.textMuted,
    marginTop: 4,
  },
  input: {
    minHeight: 52,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.pitchLine,
    paddingHorizontal: 14,
    fontSize: 18,
    color: colors.text,
  },
  message: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: 6,
  },
  rtl: {
    textAlign: 'right',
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
  secondary: {
    width: '100%',
    minHeight: 52,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: colors.onPitch,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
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
    textAlign: 'center',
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
