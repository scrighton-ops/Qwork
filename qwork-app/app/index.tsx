import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import TopAppBar from '../components/TopAppBar';
import LevelCard from '../components/LevelCard';
import WorkoutCard from '../components/WorkoutCard';
import ChallengeCard from '../components/ChallengeCard';
import BottomNavBar from '../components/BottomNavBar';
import { colors, spacing } from '../lib/theme';

type WorkoutSummary = { id: string; name: string; date: string; xpEarned: number };

const MOCK_USER = {
  level: 12,
  xp: 2450,
  xpToNextLevel: 3000,
  streak: 14,
  rank: 'ELITE III',
};

const MOCK_WORKOUTS: WorkoutSummary[] = [
  { id: '1', name: 'Morning Power Lift',   date: 'Oct 24, 2023', xpEarned: 450 },
  { id: '2', name: 'High Intensity Cardio', date: 'Oct 22, 2023', xpEarned: 320 },
  { id: '3', name: 'Leg Day Foundation',   date: 'Oct 20, 2023', xpEarned: 500 },
];

const WORKOUT_ICONS = ['fitness-center', 'speed', 'foundation'] as const;

export default function HomeScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <TopAppBar />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.section}>
          <LevelCard
            level={MOCK_USER.level}
            currentXP={MOCK_USER.xp}
            targetXP={MOCK_USER.xpToNextLevel}
            streak={MOCK_USER.streak}
            rank={MOCK_USER.rank}
          />
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>RECENT WORKOUTS</Text>
            <TouchableOpacity>
              <Text style={styles.viewAll}>VIEW ALL</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.workoutList}>
            {MOCK_WORKOUTS.map((workout, i) => (
              <WorkoutCard
                key={workout.id}
                name={workout.name}
                date={workout.date}
                xpEarned={workout.xpEarned}
                icon={WORKOUT_ICONS[i % WORKOUT_ICONS.length]}
              />
            ))}
          </View>
          <View style={styles.challengeWrapper}>
            <ChallengeCard title="Sovereign Strength" onJoin={() => {}} />
          </View>
        </View>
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
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: spacing.xl,
  },
  section: {
    paddingHorizontal: spacing.marginMobile,
    paddingTop: spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionTitle: {
    color: colors.onSurfaceVariant,
    fontSize: 14,
    fontWeight: '500',
    letterSpacing: 2,
    fontFamily: 'JetBrainsMono',
  },
  viewAll: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: 1,
    fontFamily: 'JetBrainsMono',
  },
  workoutList: {
    gap: spacing.md,
  },
  challengeWrapper: {
    marginTop: spacing.xl,
  },
});
