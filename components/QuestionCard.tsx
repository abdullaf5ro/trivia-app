import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../theme';

type Props = {
  category: string;
  question: string;
  rtl?: boolean;
};

export default function QuestionCard({ category, question, rtl = false }: Props) {
  return (
    <View style={styles.card}>
      <Text style={[styles.category, rtl && styles.rtl]}>{category.toUpperCase()}</Text>
      <Text style={[styles.question, rtl && styles.rtl]} accessibilityRole="header">
        {question}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 18,
    padding: 22,
    borderBottomWidth: 6,
    borderBottomColor: colors.accent,
  },
  category: {
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 1.5,
    color: colors.pitch,
    marginBottom: 10,
  },
  question: {
    fontSize: 24,
    lineHeight: 31,
    fontWeight: '800',
    color: colors.text,
  },
  // Arabic reads right to left: right-align and set the direction explicitly.
  rtl: {
    textAlign: 'right',
    writingDirection: 'rtl',
  },
});
