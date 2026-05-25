import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, Easing, StyleSheet } from 'react-native';
import { colors, spacing } from '../lib/theme';

interface XPBarProps {
  currentXP: number;
  targetXP: number;
}

export default function XPBar({ currentXP, targetXP }: XPBarProps) {
  const progress = Math.min(currentXP / targetXP, 1);
  const animation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animation, {
      toValue: progress,
      duration: 1000,
      delay: 300,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, [progress]);

  const widthInterpolated = animation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.wrapper}>
      <View style={styles.labels}>
        <Text style={styles.labelText}>{currentXP.toLocaleString()} XP</Text>
        <Text style={[styles.labelText, styles.labelMuted]}>{targetXP.toLocaleString()} XP</Text>
      </View>
      <View style={styles.track}>
        <Animated.View style={[styles.fill, { width: widthInterpolated }]} />
      </View>
      <Text style={styles.remaining}>
        {(targetXP - currentXP).toLocaleString()} XP UNTIL NEXT LEVEL
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.sm,
  },
  labels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  labelText: {
    color: colors.onSurface,
    fontSize: 14,
    fontWeight: '500',
    letterSpacing: 0.5,
    fontFamily: 'JetBrainsMono',
  },
  labelMuted: {
    color: colors.onSurfaceVariant,
  },
  track: {
    height: 24,
    backgroundColor: colors.surfaceContainerHighest,
    borderWidth: 1,
    borderColor: colors.surfaceVariant,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    backgroundColor: colors.primaryContainer,
  },
  remaining: {
    color: colors.onSurfaceVariant,
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: 1,
    textAlign: 'right',
    fontFamily: 'JetBrainsMono',
  },
});
