import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import XPBar from './XPBar';
import { colors, spacing, radius } from '../lib/theme';

interface LevelCardProps {
  level: number;
  currentXP: number;
  targetXP: number;
  streak: number;
  rank: string;
}

export default function LevelCard({ level, currentXP, targetXP, streak, rank }: LevelCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View>
          <Text style={styles.levelLabel}>LEVEL STATUS</Text>
          <Text style={styles.levelNumber}>Level {level}</Text>
        </View>
        <Text style={styles.nextLevel}>NEXT LEVEL</Text>
      </View>

      <XPBar currentXP={currentXP} targetXP={targetXP} />

      <View style={styles.divider} />

      <View style={styles.stats}>
        <View>
          <Text style={styles.statLabel}>STREAK</Text>
          <Text style={styles.statValue}>{streak} DAYS</Text>
        </View>
        <View style={styles.statRight}>
          <Text style={styles.statLabel}>RANK</Text>
          <Text style={styles.statValue}>{rank}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surfaceContainer,
    borderWidth: 1,
    borderColor: colors.surfaceVariant,
    borderRadius: radius.xl,
    padding: spacing.lg,
    gap: spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  levelLabel: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: 1,
    fontFamily: 'JetBrainsMono',
    marginBottom: spacing.xs,
  },
  levelNumber: {
    color: colors.onSurface,
    fontSize: 40,
    fontWeight: '800',
    lineHeight: 40,
    letterSpacing: -1,
    fontFamily: 'HankenGrotesk',
  },
  nextLevel: {
    color: colors.onSurfaceVariant,
    fontSize: 14,
    fontWeight: '500',
    letterSpacing: 0.5,
    fontFamily: 'JetBrainsMono',
  },
  divider: {
    height: 1,
    backgroundColor: colors.surfaceVariant,
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statRight: {
    alignItems: 'flex-end',
  },
  statLabel: {
    color: colors.onSurfaceVariant,
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: 1,
    fontFamily: 'JetBrainsMono',
    marginBottom: 2,
  },
  statValue: {
    color: colors.onSurface,
    fontSize: 24,
    fontWeight: '600',
    lineHeight: 28,
    fontFamily: 'HankenGrotesk',
  },
});
