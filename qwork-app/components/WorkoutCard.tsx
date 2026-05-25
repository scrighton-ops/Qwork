import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { colors, spacing, radius } from '../lib/theme';

type MaterialIconName = React.ComponentProps<typeof MaterialIcons>['name'];

interface WorkoutCardProps {
  name: string;
  date: string;
  xpEarned: number;
  icon?: MaterialIconName;
  onPress?: () => void;
}

export default function WorkoutCard({
  name,
  date,
  xpEarned,
  icon = 'fitness-center',
  onPress,
}: WorkoutCardProps) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.left}>
        <View style={styles.iconBox}>
          <MaterialIcons name={icon} size={22} color={colors.primary} />
        </View>
        <View>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.date}>{date.toUpperCase()}</Text>
        </View>
      </View>
      <Text style={styles.xp}>+{xpEarned} EXP</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surfaceContainer,
    borderWidth: 1,
    borderColor: colors.surfaceVariant,
    borderRadius: radius.md,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    flex: 1,
  },
  iconBox: {
    width: 48,
    height: 48,
    backgroundColor: colors.surfaceContainerHighest,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {
    color: colors.onSurface,
    fontSize: 18,
    fontWeight: '600',
    fontFamily: 'HankenGrotesk',
    marginBottom: 2,
  },
  date: {
    color: colors.onSurfaceVariant,
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: 1,
    fontFamily: 'JetBrainsMono',
  },
  xp: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '500',
    letterSpacing: 0.5,
    fontFamily: 'JetBrainsMono',
  },
});
