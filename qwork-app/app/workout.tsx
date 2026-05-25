import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import TopAppBar from '../components/TopAppBar';
import BottomNavBar from '../components/BottomNavBar';
import { colors, spacing, radius } from '../lib/theme';

interface WorkoutProgram {
  id: string;
  name: string;
  level: number;
  xp: number;
  xpMax: number;
  exerciseCount: number;
  muscleGroups: string;
  icon: React.ComponentProps<typeof MaterialIcons>['name'];
}

const MOCK_PROGRAMS: WorkoutProgram[] = [
  {
    id: '1',
    name: 'Push Day',
    level: 4,
    xp: 820,
    xpMax: 1000,
    exerciseCount: 6,
    muscleGroups: 'Chest · Shoulders · Triceps',
    icon: 'fitness-center',
  },
  {
    id: '2',
    name: 'Pull Day',
    level: 3,
    xp: 540,
    xpMax: 800,
    exerciseCount: 5,
    muscleGroups: 'Back · Biceps',
    icon: 'fitness-center',
  },
  {
    id: '3',
    name: 'Leg Day',
    level: 6,
    xp: 1200,
    xpMax: 1500,
    exerciseCount: 7,
    muscleGroups: 'Quads · Hamstrings · Glutes',
    icon: 'directions-run',
  },
  {
    id: '4',
    name: 'HIIT Cardio',
    level: 2,
    xp: 300,
    xpMax: 600,
    exerciseCount: 4,
    muscleGroups: 'Full Body · Cardio',
    icon: 'speed',
  },
];

export default function WorkoutScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState('');

  const filtered = MOCK_PROGRAMS.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <TopAppBar />

      {/* Search Bar */}
      <View style={styles.searchWrapper}>
        <View style={styles.searchBar}>
          <MaterialIcons name="search" size={20} color={colors.onSurfaceVariant} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search workouts..."
            placeholderTextColor={colors.onSurfaceVariant}
            value={search}
            onChangeText={setSearch}
          />
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Section header */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>MY WORKOUTS</Text>
          <Text style={styles.sectionCount}>{filtered.length}</Text>
        </View>

        {/* Workout program cards */}
        <View style={styles.list}>
          {filtered.map((program) => {
            const progress = program.xp / program.xpMax;
            return (
              <TouchableOpacity
                key={program.id}
                style={styles.card}
                activeOpacity={0.75}
              >
                <View style={styles.cardTop}>
                  <View style={styles.cardLeft}>
                    <View style={styles.iconBox}>
                      <MaterialIcons name={program.icon} size={22} color={colors.primary} />
                    </View>
                    <View>
                      <Text style={styles.cardName}>{program.name}</Text>
                      <Text style={styles.cardMuscles}>{program.muscleGroups}</Text>
                    </View>
                  </View>
                  <View style={styles.levelBadge}>
                    <Text style={styles.levelLabel}>LVL</Text>
                    <Text style={styles.levelValue}>{program.level}</Text>
                  </View>
                </View>

                {/* XP bar */}
                <View style={styles.xpRow}>
                  <View style={styles.xpTrack}>
                    <View style={[styles.xpFill, { width: `${progress * 100}%` }]} />
                  </View>
                  <Text style={styles.xpLabel}>{program.xp}/{program.xpMax} XP</Text>
                </View>

                <Text style={styles.exerciseCount}>{program.exerciseCount} EXERCISES</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* New Workout CTA */}
        <TouchableOpacity
          style={styles.newCard}
          activeOpacity={0.8}
          onPress={() => router.push('/create-workout')}
        >
          <View style={styles.newCardInner}>
            <View style={styles.newIconBox}>
              <MaterialIcons name="add" size={28} color={colors.primary} />
            </View>
            <View>
              <Text style={styles.newTitle}>NEW WORKOUT</Text>
              <Text style={styles.newSubtitle}>Build a custom routine</Text>
            </View>
          </View>
          <MaterialIcons name="chevron-right" size={22} color={colors.onSurfaceVariant} />
        </TouchableOpacity>
      </ScrollView>

      <BottomNavBar />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  searchWrapper: {
    paddingHorizontal: spacing.marginMobile,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.surfaceVariant,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceContainer,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    gap: spacing.sm,
  },
  searchInput: {
    flex: 1,
    color: colors.onSurface,
    fontSize: 16,
    fontFamily: 'HankenGrotesk',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing.marginMobile,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xl,
    gap: spacing.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.xs,
  },
  sectionTitle: {
    color: colors.onSurfaceVariant,
    fontSize: 14,
    fontWeight: '500',
    letterSpacing: 2,
    fontFamily: 'JetBrainsMono',
  },
  sectionCount: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: 1,
    fontFamily: 'JetBrainsMono',
  },
  list: {
    gap: spacing.md,
  },
  card: {
    backgroundColor: colors.surfaceContainer,
    borderWidth: 1,
    borderColor: colors.surfaceVariant,
    borderRadius: radius.md,
    padding: spacing.md,
    gap: spacing.sm,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    flex: 1,
  },
  iconBox: {
    width: 44,
    height: 44,
    backgroundColor: colors.surfaceContainerHighest,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardName: {
    color: colors.onSurface,
    fontSize: 18,
    fontWeight: '600',
    fontFamily: 'HankenGrotesk',
  },
  cardMuscles: {
    color: colors.onSurfaceVariant,
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: 0.5,
    fontFamily: 'JetBrainsMono',
    marginTop: 2,
  },
  levelBadge: {
    alignItems: 'center',
    backgroundColor: colors.surfaceContainerHighest,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.sm,
  },
  levelLabel: {
    color: colors.onSurfaceVariant,
    fontSize: 10,
    fontWeight: '500',
    letterSpacing: 1,
    fontFamily: 'JetBrainsMono',
  },
  levelValue: {
    color: colors.primary,
    fontSize: 18,
    fontWeight: '700',
    fontFamily: 'HankenGrotesk',
    lineHeight: 20,
  },
  xpRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  xpTrack: {
    flex: 1,
    height: 6,
    backgroundColor: colors.surfaceContainerHighest,
    borderWidth: 1,
    borderColor: colors.surfaceVariant,
    overflow: 'hidden',
  },
  xpFill: {
    height: '100%',
    backgroundColor: colors.primaryContainer,
  },
  xpLabel: {
    color: colors.onSurfaceVariant,
    fontSize: 11,
    fontWeight: '500',
    letterSpacing: 0.5,
    fontFamily: 'JetBrainsMono',
    width: 90,
    textAlign: 'right',
  },
  exerciseCount: {
    color: colors.onSurfaceVariant,
    fontSize: 11,
    fontWeight: '500',
    letterSpacing: 1,
    fontFamily: 'JetBrainsMono',
  },
  newCard: {
    backgroundColor: colors.surfaceContainer,
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: radius.md,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.xs,
  },
  newCardInner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  newIconBox: {
    width: 44,
    height: 44,
    backgroundColor: colors.surfaceContainerHighest,
    borderWidth: 1,
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  newTitle: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '500',
    letterSpacing: 1.5,
    fontFamily: 'JetBrainsMono',
  },
  newSubtitle: {
    color: colors.onSurfaceVariant,
    fontSize: 13,
    fontFamily: 'HankenGrotesk',
    marginTop: 2,
  },
});
