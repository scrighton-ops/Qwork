import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, spacing, radius } from '../lib/theme';

interface ChallengeCardProps {
  label?: string;
  title: string;
  onJoin?: () => void;
}

export default function ChallengeCard({
  label = 'Challenge Active',
  title,
  onJoin,
}: ChallengeCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.content}>
        <Text style={styles.label}>{label.toUpperCase()}</Text>
        <Text style={styles.title}>{title}</Text>
        <TouchableOpacity style={styles.button} onPress={onJoin} activeOpacity={0.8}>
          <Text style={styles.buttonText}>JOIN NOW</Text>
        </TouchableOpacity>
      </View>
      <MaterialCommunityIcons
        name="trophy"
        size={120}
        color={colors.onPrimaryContainer}
        style={styles.trophyIcon}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.primaryContainer,
    borderRadius: radius.xl,
    padding: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
    position: 'relative',
  },
  content: {
    flex: 1,
    zIndex: 1,
    gap: spacing.sm,
  },
  label: {
    color: colors.onPrimaryContainer,
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: 1,
    fontFamily: 'JetBrainsMono',
    opacity: 0.8,
  },
  title: {
    color: colors.onPrimaryContainer,
    fontSize: 24,
    fontWeight: '600',
    fontFamily: 'HankenGrotesk',
    lineHeight: 28,
  },
  button: {
    backgroundColor: colors.onPrimaryContainer,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    alignSelf: 'flex-start',
    marginTop: spacing.xs,
  },
  buttonText: {
    color: colors.primaryFixed,
    fontSize: 14,
    fontWeight: '500',
    letterSpacing: 0.5,
    fontFamily: 'JetBrainsMono',
  },
  trophyIcon: {
    position: 'absolute',
    right: -16,
    bottom: -16,
    opacity: 0.2,
  },
});
