import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { colors, spacing, radius } from '../lib/theme';

const MUSCLE_GROUPS = [
  'CHEST', 'BACK', 'LEGS', 'SHOULDERS', 'ARMS', 'CORE', 'CARDIO', 'FULL BODY',
];

const EXERCISE_SUGGESTIONS = [
  'Bench Press', 'Squat', 'Deadlift', 'Pull-Up', 'Shoulder Press',
  'Romanian Deadlift', 'Incline Dumbbell Press', 'Barbell Row', 'Leg Press',
  'Tricep Dips', 'Bicep Curls', 'Lateral Raises', 'Plank', 'Cable Row',
];

export default function CreateWorkoutScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [selectedGroups, setSelectedGroups] = useState<string[]>([]);
  const [exerciseSearch, setExerciseSearch] = useState('');
  const [selectedExercises, setSelectedExercises] = useState<string[]>([]);

  const toggleGroup = (g: string) => {
    setSelectedGroups((prev) =>
      prev.includes(g) ? prev.filter((x) => x !== g) : [...prev, g]
    );
  };

  const toggleExercise = (e: string) => {
    setSelectedExercises((prev) =>
      prev.includes(e) ? prev.filter((x) => x !== e) : [...prev, e]
    );
  };

  const filteredExercises = EXERCISE_SUGGESTIONS.filter((e) =>
    e.toLowerCase().includes(exerciseSearch.toLowerCase())
  );

  const canCreate = name.trim().length > 0 && selectedExercises.length > 0;

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={[styles.root, { paddingTop: insets.top }]}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <MaterialIcons name="arrow-back" size={22} color={colors.onSurface} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>CREATE WORKOUT</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Name */}
          <View style={styles.field}>
            <Text style={styles.fieldLabel}>WORKOUT NAME</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Push Day A"
              placeholderTextColor={colors.outline}
              value={name}
              onChangeText={setName}
            />
          </View>

          {/* Description */}
          <View style={styles.field}>
            <Text style={styles.fieldLabel}>DESCRIPTION <Text style={styles.optional}>(OPTIONAL)</Text></Text>
            <TextInput
              style={[styles.input, styles.inputMultiline]}
              placeholder="What's the focus of this workout?"
              placeholderTextColor={colors.outline}
              value={description}
              onChangeText={setDescription}
              multiline
              numberOfLines={3}
            />
          </View>

          {/* Muscle Groups */}
          <View style={styles.field}>
            <Text style={styles.fieldLabel}>TARGET MUSCLE GROUPS</Text>
            <View style={styles.chips}>
              {MUSCLE_GROUPS.map((g) => {
                const active = selectedGroups.includes(g);
                return (
                  <TouchableOpacity
                    key={g}
                    style={[styles.chip, active && styles.chipActive]}
                    onPress={() => toggleGroup(g)}
                    activeOpacity={0.7}
                  >
                    <Text style={[styles.chipText, active && styles.chipTextActive]}>
                      {g}
                    </Text>
                    {active && (
                      <MaterialIcons name="close" size={12} color={colors.onPrimary} />
                    )}
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Exercises */}
          <View style={styles.field}>
            <Text style={styles.fieldLabel}>
              EXERCISES{' '}
              {selectedExercises.length > 0 && (
                <Text style={styles.exerciseCount}>({selectedExercises.length} SELECTED)</Text>
              )}
            </Text>

            {/* Selected exercises chips */}
            {selectedExercises.length > 0 && (
              <View style={styles.selectedExercises}>
                {selectedExercises.map((e) => (
                  <TouchableOpacity
                    key={e}
                    style={styles.exerciseChip}
                    onPress={() => toggleExercise(e)}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.exerciseChipText}>{e}</Text>
                    <MaterialIcons name="close" size={12} color={colors.onPrimary} />
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {/* Search */}
            <View style={styles.exerciseSearch}>
              <MaterialIcons name="search" size={18} color={colors.onSurfaceVariant} />
              <TextInput
                style={styles.exerciseSearchInput}
                placeholder="Search exercises..."
                placeholderTextColor={colors.onSurfaceVariant}
                value={exerciseSearch}
                onChangeText={setExerciseSearch}
              />
            </View>

            {/* Suggestions */}
            <View style={styles.suggestions}>
              {filteredExercises.map((e) => {
                const selected = selectedExercises.includes(e);
                return (
                  <TouchableOpacity
                    key={e}
                    style={styles.suggestionRow}
                    onPress={() => toggleExercise(e)}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.suggestionName}>{e}</Text>
                    <MaterialIcons
                      name={selected ? 'check-box' : 'check-box-outline-blank'}
                      size={20}
                      color={selected ? colors.primaryContainer : colors.outlineVariant}
                    />
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </ScrollView>

        {/* Create button */}
        <View style={[styles.footer, { paddingBottom: insets.bottom + spacing.md }]}>
          <TouchableOpacity
            style={[styles.createButton, !canCreate && styles.createButtonDisabled]}
            onPress={() => canCreate && router.back()}
            activeOpacity={canCreate ? 0.8 : 1}
          >
            <Text style={styles.createButtonText}>CREATE WORKOUT</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    backgroundColor: colors.surface,
    borderBottomWidth: 2,
    borderBottomColor: colors.surfaceVariant,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.marginMobile,
    paddingVertical: spacing.md,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    color: colors.onSurface,
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 2,
    fontFamily: 'JetBrainsMono',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing.marginMobile,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xl,
    gap: spacing.lg,
  },
  field: {
    gap: spacing.sm,
  },
  fieldLabel: {
    color: colors.onSurfaceVariant,
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: 1.5,
    fontFamily: 'JetBrainsMono',
  },
  optional: {
    color: colors.outline,
  },
  input: {
    backgroundColor: colors.surfaceContainer,
    borderBottomWidth: 2,
    borderBottomColor: colors.outlineVariant,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
    color: colors.onSurface,
    fontSize: 16,
    fontFamily: 'HankenGrotesk',
  },
  inputMultiline: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
    backgroundColor: colors.surfaceContainer,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    borderRadius: radius.sm,
  },
  chipActive: {
    backgroundColor: colors.primaryContainer,
    borderColor: colors.primaryContainer,
  },
  chipText: {
    color: colors.onSurfaceVariant,
    fontSize: 11,
    fontWeight: '500',
    letterSpacing: 1,
    fontFamily: 'JetBrainsMono',
  },
  chipTextActive: {
    color: colors.onPrimary,
  },
  exerciseCount: {
    color: colors.primary,
  },
  selectedExercises: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  exerciseChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs,
    backgroundColor: colors.primaryContainer,
    borderRadius: radius.sm,
  },
  exerciseChipText: {
    color: colors.onPrimary,
    fontSize: 12,
    fontFamily: 'HankenGrotesk',
    fontWeight: '500',
  },
  exerciseSearch: {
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
  exerciseSearchInput: {
    flex: 1,
    color: colors.onSurface,
    fontSize: 15,
    fontFamily: 'HankenGrotesk',
  },
  suggestions: {
    backgroundColor: colors.surfaceContainer,
    borderWidth: 1,
    borderColor: colors.surfaceVariant,
    borderRadius: radius.md,
    overflow: 'hidden',
  },
  suggestionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
    borderBottomWidth: 1,
    borderBottomColor: colors.surfaceVariant,
  },
  suggestionName: {
    color: colors.onSurface,
    fontSize: 15,
    fontFamily: 'HankenGrotesk',
  },
  footer: {
    paddingHorizontal: spacing.marginMobile,
    paddingTop: spacing.md,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.surfaceVariant,
  },
  createButton: {
    backgroundColor: colors.primaryContainer,
    paddingVertical: spacing.md,
    alignItems: 'center',
    borderRadius: radius.md,
  },
  createButtonDisabled: {
    opacity: 0.4,
  },
  createButtonText: {
    color: colors.onPrimary,
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 2,
    fontFamily: 'JetBrainsMono',
  },
});
