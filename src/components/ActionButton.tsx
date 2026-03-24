import { Feather } from '@expo/vector-icons';
import type { ComponentProps } from 'react';
import { Pressable, StyleSheet, Text, type StyleProp, type ViewStyle } from 'react-native';
import { colors, radius, spacing, typography } from '../theme';

type FeatherIconName = ComponentProps<typeof Feather>['name'];

type ActionButtonProps = {
  label: string;
  icon?: FeatherIconName;
  variant?: 'filled' | 'outline' | 'soft';
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
};

export function ActionButton({
  label,
  icon,
  variant = 'filled',
  onPress,
  style,
}: ActionButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        variant === 'filled'
          ? styles.filled
          : variant === 'soft'
            ? styles.soft
            : styles.outline,
        pressed && styles.pressed,
        style,
      ]}
    >
      {icon ? (
        <Feather
          color={variant === 'filled' ? colors.card : colors.primaryStrong}
          name={icon}
          size={14}
          style={styles.icon}
        />
      ) : null}
      <Text style={[styles.label, variant === 'filled' ? styles.filledLabel : styles.outlineLabel]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 34,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  filled: {
    backgroundColor: colors.primary,
  },
  soft: {
    backgroundColor: colors.primarySoft,
  },
  outline: {
    backgroundColor: colors.card,
    borderWidth: 1.2,
    borderColor: colors.primaryStrong,
  },
  pressed: {
    opacity: 0.84,
    transform: [{ scale: 0.985 }],
  },
  icon: {
    marginRight: spacing.xs,
  },
  label: {
    ...typography.caption,
  },
  filledLabel: {
    color: colors.card,
  },
  outlineLabel: {
    color: colors.primaryStrong,
  },
});
