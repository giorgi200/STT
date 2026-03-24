import { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { colors, radius, spacing } from '../theme';

type StatusWaveProps = {
  active: boolean;
  color?: string;
  compact?: boolean;
};

const BAR_COUNT = 6;

export function StatusWave({
  active,
  color = colors.primary,
  compact = false,
}: StatusWaveProps) {
  const animatedValues = useRef(
    Array.from({ length: BAR_COUNT }, () => new Animated.Value(0.3)),
  ).current;

  useEffect(() => {
    const animations: Animated.CompositeAnimation[] = [];

    if (!active) {
      animatedValues.forEach((value) => value.setValue(0.3));
      return;
    }

    animatedValues.forEach((value, index) => {
      const animation = Animated.loop(
        Animated.sequence([
          Animated.delay(index * 90),
          Animated.timing(value, {
            toValue: 1,
            duration: 320,
            useNativeDriver: true,
          }),
          Animated.timing(value, {
            toValue: 0.28,
            duration: 320,
            useNativeDriver: true,
          }),
        ]),
      );

      animations.push(animation);
      animation.start();
    });

    return () => {
      animations.forEach((animation) => animation.stop());
    };
  }, [active, animatedValues]);

  return (
    <View style={[styles.row, compact && styles.compactRow]}>
      {animatedValues.map((value, index) => (
        <Animated.View
          key={index}
          style={[
            styles.bar,
            compact ? styles.compactBar : styles.regularBar,
            {
              backgroundColor: color,
              transform: [{ scaleY: value }],
            },
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    height: 28,
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: spacing.xs,
  },
  compactRow: {
    height: 18,
  },
  bar: {
    borderRadius: radius.pill,
  },
  regularBar: {
    width: 4,
    height: 24,
  },
  compactBar: {
    width: 3,
    height: 16,
  },
});
