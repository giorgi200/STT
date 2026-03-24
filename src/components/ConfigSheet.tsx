import { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { inputOptions, languageOptions, modelOptions, speakerOptions } from '../data/mockData';
import { colors, radius, shadows, spacing, typography } from '../theme';
import { ActionButton } from './ActionButton';
import { SelectField } from './SelectField';

type ConfigSheetProps = {
  visible: boolean;
  language: string;
  speakerMode: string;
  model: string;
  inputSource: string;
  punctuationEnabled: boolean;
  capitalizationEnabled: boolean;
  onClose: () => void;
  onApply: () => void;
  onLanguageChange: (value: string) => void;
  onSpeakerModeChange: (value: string) => void;
  onModelChange: (value: string) => void;
  onInputSourceChange: (value: string) => void;
  onPunctuationToggle: () => void;
  onCapitalizationToggle: () => void;
};

type OpenField = 'language' | 'speaker' | 'model' | 'input' | null;

function ToggleOption({
  label,
  checked,
  onPress,
}: {
  label: string;
  checked: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.toggleItem, pressed && styles.togglePressed]}>
      <View style={[styles.toggleCircle, checked && styles.toggleCircleChecked]}>
        {checked ? <View style={styles.toggleDot} /> : null}
      </View>
      <Text style={styles.toggleLabel}>{label}</Text>
    </Pressable>
  );
}

export function ConfigSheet({
  visible,
  language,
  speakerMode,
  model,
  inputSource,
  punctuationEnabled,
  capitalizationEnabled,
  onClose,
  onApply,
  onLanguageChange,
  onSpeakerModeChange,
  onModelChange,
  onInputSourceChange,
  onPunctuationToggle,
  onCapitalizationToggle,
}: ConfigSheetProps) {
  const { height } = useWindowDimensions();
  const [mounted, setMounted] = useState(visible);
  const [openField, setOpenField] = useState<OpenField>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const progress = useRef(new Animated.Value(visible ? 1 : 0)).current;

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredLanguages = normalizedQuery
    ? languageOptions.filter((option) => option.toLowerCase().includes(normalizedQuery))
    : languageOptions;

  useEffect(() => {
    if (visible) {
      setMounted(true);
      Animated.timing(progress, {
        toValue: 1,
        duration: 260,
        useNativeDriver: true,
      }).start();
      return;
    }

    Animated.timing(progress, {
      toValue: 0,
      duration: 220,
      useNativeDriver: true,
    }).start(({ finished }) => {
      if (finished) {
        setMounted(false);
        setOpenField(null);
        setSearchQuery('');
      }
    });
  }, [progress, visible]);

  const translateY = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [height * 0.7, 0],
  });

  const backdropOpacity = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
  });

  if (!mounted) {
    return null;
  }

  const handleApply = () => {
    setOpenField(null);
    onApply();
  };

  return (
    <Modal animationType="none" onRequestClose={onClose} transparent visible={mounted}>
      <View style={styles.modalRoot}>
        <Animated.View pointerEvents="none" style={[styles.backdrop, { opacity: backdropOpacity }]} />
        <Pressable onPress={onClose} style={StyleSheet.absoluteFillObject} />

        <Animated.View
          style={[
            styles.sheet,
            {
              maxHeight: height * 0.66,
              transform: [{ translateY }],
            },
          ]}
        >
          <View style={styles.handle} />
          <View style={styles.fields}>
            <SelectField
              isOpen={openField === 'language'}
              onPress={() => setOpenField(openField === 'language' ? null : 'language')}
              onSearchChange={setSearchQuery}
              onSelect={(value) => {
                onLanguageChange(value);
                setOpenField(null);
                setSearchQuery('');
              }}
              options={filteredLanguages}
              searchable
              searchValue={searchQuery}
              value={language}
            />

            <SelectField
              isOpen={openField === 'speaker'}
              onPress={() => setOpenField(openField === 'speaker' ? null : 'speaker')}
              onSelect={(value) => {
                onSpeakerModeChange(value);
                setOpenField(null);
              }}
              options={speakerOptions}
              value={speakerMode}
            />

            <SelectField
              isOpen={openField === 'model'}
              onPress={() => setOpenField(openField === 'model' ? null : 'model')}
              onSelect={(value) => {
                onModelChange(value);
                setOpenField(null);
              }}
              options={modelOptions}
              value={model}
            />

            <SelectField
              isOpen={openField === 'input'}
              onPress={() => setOpenField(openField === 'input' ? null : 'input')}
              onSelect={(value) => {
                onInputSourceChange(value);
                setOpenField(null);
              }}
              options={inputOptions}
              value={inputSource}
            />

            <View style={styles.toggleRow}>
              <ToggleOption
                checked={punctuationEnabled}
                label="პუნქტუაცია"
                onPress={onPunctuationToggle}
              />
              <ToggleOption
                checked={capitalizationEnabled}
                label="კაპიტალიზაცია"
                onPress={onCapitalizationToggle}
              />
            </View>
          </View>

          <View style={styles.actions}>
            <ActionButton
              label="გაუქმება"
              onPress={onClose}
              style={styles.actionHalf}
              variant="soft"
            />
            <ActionButton
              label="დადასტურება"
              onPress={handleApply}
              style={styles.actionHalf}
              variant="filled"
            />
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalRoot: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.backdrop,
  },
  sheet: {
    borderTopLeftRadius: radius.sheet,
    borderTopRightRadius: radius.sheet,
    backgroundColor: colors.card,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.xxl,
    rowGap: spacing.lg,
    ...shadows.floating,
  },
  handle: {
    alignSelf: 'center',
    width: 44,
    height: 5,
    borderRadius: radius.pill,
    backgroundColor: colors.hairline,
    marginBottom: spacing.xs,
  },
  fields: {
    rowGap: spacing.sm,
  },
  toggleRow: {
    marginTop: spacing.xs,
    flexDirection: 'row',
    justifyContent: 'space-between',
    columnGap: spacing.md,
  },
  toggleItem: {
    flex: 1,
    minHeight: 38,
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: spacing.sm,
  },
  togglePressed: {
    opacity: 0.78,
  },
  toggleCircle: {
    width: 20,
    height: 20,
    borderRadius: radius.pill,
    borderWidth: 1.5,
    borderColor: colors.borderStrong,
    alignItems: 'center',
    justifyContent: 'center',
  },
  toggleCircleChecked: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  toggleDot: {
    width: 7,
    height: 7,
    borderRadius: radius.pill,
    backgroundColor: colors.card,
  },
  toggleLabel: {
    ...typography.bodyStrong,
    color: colors.text,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    columnGap: spacing.md,
    marginTop: spacing.xs,
  },
  actionHalf: {
    flex: 1,
    minHeight: 44,
  },
});
