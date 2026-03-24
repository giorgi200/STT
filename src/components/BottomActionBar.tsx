import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { useEffect, useRef } from 'react';
import {
  ActivityIndicator,
  Animated,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import type { PrototypeMode } from '../data/mockData';
import { colors, radius, spacing, typography } from '../theme';

type BottomActionBarProps = {
  mode: PrototypeMode;
  onAudioPress: () => void;
  onRecordPress: () => void;
  onYoutubePress: () => void;
};

export function BottomActionBar({
  mode,
  onAudioPress,
  onRecordPress,
  onYoutubePress,
}: BottomActionBarProps) {
  const pulse = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    let animation: Animated.CompositeAnimation | undefined;

    if (mode === 'recording') {
      animation = Animated.loop(
        Animated.sequence([
          Animated.timing(pulse, {
            toValue: 1.35,
            duration: 920,
            useNativeDriver: true,
          }),
          Animated.timing(pulse, {
            toValue: 0.9,
            duration: 920,
            useNativeDriver: true,
          }),
        ]),
      );
      animation.start();
    } else {
      pulse.stopAnimation();
      pulse.setValue(0.9);
    }

    return () => {
      animation?.stop();
    };
  }, [mode, pulse]);

  return (
    <View style={styles.wrap}>
      <Pressable onPress={onAudioPress} style={({ pressed }) => [styles.sideAction, pressed && styles.sideActionPressed]}>
        <Feather color={colors.textSecondary} name="file-plus" size={30} />
        <Text style={styles.sideLabel}>აუდიო ფაილი</Text>
      </Pressable>

      <View style={styles.centerAction}>
        {mode === 'recording' ? (
          <Animated.View
            pointerEvents="none"
            style={[
              styles.pulse,
              {
                transform: [{ scale: pulse }],
                opacity: pulse.interpolate({
                  inputRange: [0.9, 1.35],
                  outputRange: [0.22, 0],
                }),
              },
            ]}
          />
        ) : null}

        <Pressable onPress={onRecordPress} style={({ pressed }) => [styles.recordButton, pressed && styles.recordPressed]}>
          {mode === 'recording' ? (
            <View style={styles.stopSquare} />
          ) : mode === 'processing' ? (
            <ActivityIndicator color={colors.card} />
          ) : (
            <Feather color={colors.card} name="mic" size={23} />
          )}
        </Pressable>

        <Text style={styles.centerLabel}>
          {mode === 'recording' ? 'შეჩერება' : mode === 'processing' ? 'მუშავდება' : 'ჩაწერა'}
        </Text>
      </View>

      <Pressable
        onPress={onYoutubePress}
        style={({ pressed }) => [styles.sideAction, pressed && styles.sideActionPressed]}
      >
        <MaterialCommunityIcons color={colors.youtube} name="youtube" size={34} />
        <Text style={styles.sideLabel}>YouTube Link</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    paddingTop: spacing.sm,
    paddingBottom: spacing.xs,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  sideAction: {
    width: 90,
    alignItems: 'center',
    rowGap: spacing.sm,
  },
  sideActionPressed: {
    opacity: 0.72,
  },
  sideLabel: {
    ...typography.caption,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  centerAction: {
    alignItems: 'center',
    justifyContent: 'flex-end',
    minWidth: 120,
  },
  pulse: {
    position: 'absolute',
    width: 72,
    height: 72,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
    top: -10,
  },
  recordButton: {
    width: 58,
    height: 58,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  recordPressed: {
    transform: [{ scale: 0.97 }],
  },
  stopSquare: {
    width: 18,
    height: 18,
    borderRadius: 5,
    backgroundColor: colors.card,
  },
  centerLabel: {
    ...typography.caption,
    marginTop: spacing.sm,
    color: colors.textSecondary,
  },
});
