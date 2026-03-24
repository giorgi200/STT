import { Feather } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '../theme';

type HistoryCardProps = {
  text: string;
};

export function HistoryCard({ text }: HistoryCardProps) {
  return (
    <Pressable style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}>
      <View style={styles.leading}>
        <Feather color={colors.primary} name="edit-3" size={18} />
      </View>
      <Text numberOfLines={2} style={styles.text}>
        {text}
      </Text>
      <View style={styles.trailing}>
        <Feather color={colors.textSecondary} name="trash-2" size={18} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 86,
    borderRadius: radius.md,
    borderWidth: 1.2,
    borderColor: colors.primaryBorder,
    backgroundColor: colors.card,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: spacing.sm,
  },
  cardPressed: {
    opacity: 0.88,
  },
  leading: {
    width: 28,
    alignItems: 'center',
  },
  trailing: {
    width: 28,
    alignItems: 'center',
  },
  text: {
    flex: 1,
    ...typography.caption,
    color: colors.text,
    lineHeight: 18,
    fontWeight: '600',
  },
});
