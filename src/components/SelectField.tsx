import { Feather } from '@expo/vector-icons';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors, radius, spacing, typography } from '../theme';

type SelectFieldProps = {
  value: string;
  isOpen: boolean;
  options: string[];
  searchable?: boolean;
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  onPress: () => void;
  onSelect: (value: string) => void;
};

export function SelectField({
  value,
  isOpen,
  options,
  searchable = false,
  searchValue = '',
  onSearchChange,
  onPress,
  onSelect,
}: SelectFieldProps) {
  return (
    <View style={styles.wrapper}>
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [
          styles.field,
          isOpen && styles.fieldOpen,
          pressed && styles.fieldPressed,
        ]}
      >
        <Text style={styles.value}>{value}</Text>
        <Feather
          color={colors.textSecondary}
          name={isOpen ? 'chevron-up' : 'chevron-down'}
          size={18}
        />
      </Pressable>

      {isOpen ? (
        <View style={styles.dropdown}>
          {searchable ? (
            <View style={styles.searchShell}>
              <Feather color={colors.textMuted} name="search" size={15} />
              <TextInput
                onChangeText={onSearchChange}
                placeholder="ძებნა"
                placeholderTextColor={colors.textMuted}
                style={styles.searchInput}
                value={searchValue}
              />
            </View>
          ) : null}

          <ScrollView
            bounces={false}
            keyboardShouldPersistTaps="handled"
            nestedScrollEnabled
            style={[
              styles.optionScroll,
              searchable ? styles.optionScrollTall : styles.optionScrollShort,
            ]}
            showsVerticalScrollIndicator={searchable}
          >
            {options.map((option, index) => {
              const selected = option === value;

              return (
                <Pressable
                  key={option}
                  onPress={() => onSelect(option)}
                  style={({ pressed }) => [
                    styles.optionRow,
                    index === options.length - 1 && styles.optionRowLast,
                    pressed && styles.optionPressed,
                  ]}
                >
                  <Text style={[styles.optionText, selected && styles.optionTextSelected]}>
                    {option}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.sm,
  },
  field: {
    minHeight: 46,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    backgroundColor: colors.card,
    paddingHorizontal: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  fieldOpen: {
    borderColor: colors.primaryBorder,
  },
  fieldPressed: {
    opacity: 0.88,
  },
  value: {
    ...typography.body,
    color: colors.text,
  },
  dropdown: {
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    backgroundColor: colors.card,
    overflow: 'hidden',
  },
  searchShell: {
    margin: spacing.xs,
    minHeight: 40,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: spacing.sm,
  },
  searchInput: {
    flex: 1,
    ...typography.body,
    color: colors.text,
    paddingVertical: spacing.sm,
  },
  optionScroll: {
    width: '100%',
  },
  optionScrollShort: {
    maxHeight: 140,
  },
  optionScrollTall: {
    maxHeight: 170,
  },
  optionRow: {
    minHeight: 36,
    paddingHorizontal: spacing.md,
    justifyContent: 'center',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.borderStrong,
  },
  optionRowLast: {
    borderBottomWidth: 0,
  },
  optionPressed: {
    backgroundColor: colors.primaryWash,
  },
  optionText: {
    ...typography.body,
    color: colors.text,
  },
  optionTextSelected: {
    color: colors.primaryStrong,
    fontWeight: '600',
  },
});
