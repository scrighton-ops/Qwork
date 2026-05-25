import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import Svg, { Circle, G } from 'react-native-svg';
import BottomNavBar from '../components/BottomNavBar';
import { colors, spacing, radius } from '../lib/theme';

// ── Donut chart geometry ─────────────────────────────────────────────────────
const DR = 44;
const DCX = 60;
const DCY = 60;
const DC = 2 * Math.PI * DR; // 276.46

const PROTEIN_PCT = 0.28;
const CARBS_PCT   = 0.42;
const FAT_PCT     = 0.25;

const P_FILL = DC * PROTEIN_PCT;
const C_FILL = DC * CARBS_PCT;
const F_FILL = DC * FAT_PCT;

// ── Mock data ────────────────────────────────────────────────────────────────
const MACROS = [
  {
    id: 'protein', color: colors.primaryContainer,
    eyebrow: 'Building Block', label: 'Protein',
    current: 128, total: 180, pct: 71, unit: 'g',
    sources: [{ label: 'Animal', val: '86g' }, { label: 'Plant', val: '28g' }, { label: 'Supplement', val: '14g' }],
  },
  {
    id: 'carbs', color: colors.tertiary,
    eyebrow: 'Energy Source', label: 'Carbohydrates',
    current: 194, total: 240, pct: 81, unit: 'g',
    sources: [{ label: 'Sugar', val: '38g' }, { label: 'Fiber', val: '24g' }, { label: 'Net Carbs', val: '170g' }],
  },
  {
    id: 'fat', color: colors.secondary,
    eyebrow: 'Essential', label: 'Fats',
    current: 52, total: 72, pct: 72, unit: 'g',
    sources: [{ label: 'Saturated', val: '12g' }, { label: 'Unsat.', val: '34g' }, { label: 'Trans', val: '0g' }],
  },
];

const MICROS = [
  { num: '01', name: 'Fiber',     detail: '24g / 30g',      pct: 80, color: colors.primaryContainer },
  { num: '02', name: 'Iron',      detail: '14mg / 18mg',    pct: 78, color: colors.primaryContainer },
  { num: '03', name: 'Calcium',   detail: '760mg / 1000mg', pct: 76, color: colors.primaryContainer },
  { num: '04', name: 'Vitamin D', detail: '11μg / 20μg',    pct: 55, color: colors.tertiary },
  { num: '05', name: 'Vitamin C', detail: '82mg / 90mg',    pct: 91, color: colors.primaryContainer },
  { num: '06', name: 'Sodium',    detail: '2,140mg / 2,300mg', pct: 93, color: colors.error },
  { num: '07', name: 'Potassium', detail: '2,940mg / 3,500mg', pct: 84, color: colors.primaryContainer },
];

const SPLIT = [
  { color: colors.primaryContainer, label: 'Protein', pct: '28%' },
  { color: colors.tertiary,         label: 'Carbs',   pct: '42%' },
  { color: colors.secondary,        label: 'Fat',     pct: '25%' },
  { color: colors.surfaceVariant,   label: 'Other',   pct: '5%',  muted: true },
];

// ── Screen ───────────────────────────────────────────────────────────────────
export default function NutritionDetailsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      {/* ── Header ── */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.headerBtn} onPress={() => router.back()} activeOpacity={0.8}>
          <MaterialIcons name="arrow-back" size={22} color={colors.onSurface} />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerDate}>OCT 26, 2023</Text>
          <Text style={styles.headerTitle}>Nutrition Details</Text>
        </View>
        <TouchableOpacity style={styles.headerBtn} activeOpacity={0.8}>
          <MaterialIcons name="share" size={22} color={colors.onSurface} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Summary strip ── */}
        <View style={styles.section}>
          <View style={styles.summaryCard}>
            <View style={styles.summaryCol}>
              <Text style={styles.summaryLabel}>Consumed</Text>
              <Text style={styles.summaryValue}>1,847</Text>
              <Text style={styles.summaryUnit}>KCAL</Text>
            </View>
            <View style={styles.summaryDivider} />
            <View style={styles.summaryCol}>
              <Text style={styles.summaryLabel}>Burned</Text>
              <Text style={[styles.summaryValue, { color: colors.tertiary }]}>412</Text>
              <Text style={styles.summaryUnit}>KCAL</Text>
            </View>
            <View style={styles.summaryDivider} />
            <View style={styles.summaryCol}>
              <Text style={styles.summaryLabel}>Net</Text>
              <Text style={[styles.summaryValue, { color: colors.primary }]}>1,435</Text>
              <Text style={styles.summaryUnit}>KCAL</Text>
            </View>
          </View>
        </View>

        {/* ── Macronutrients ── */}
        <View style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>MACRONUTRIENTS</Text>
            <Text style={styles.sectionCount}>3 OF 3</Text>
          </View>
          <View style={styles.macroCardList}>
            {MACROS.map((m) => (
              <View key={m.id} style={styles.macroCard}>
                <View style={styles.macroCardTop}>
                  <View style={styles.macroCardLeft}>
                    <View style={styles.macroColorBox}>
                      <View style={[styles.macroColorDot, { backgroundColor: m.color }]} />
                    </View>
                    <View>
                      <Text style={styles.macroCardEyebrow}>{m.eyebrow.toUpperCase()}</Text>
                      <Text style={styles.macroCardLabel}>{m.label}</Text>
                    </View>
                  </View>
                  <View style={styles.macroCardRight}>
                    <Text style={styles.macroCardValue}>
                      {m.current}
                      <Text style={styles.macroCardUnit}>{m.unit}</Text>
                    </Text>
                    <Text style={styles.macroCardTotal}>of {m.total}{m.unit}</Text>
                  </View>
                </View>
                <View style={styles.barTrack}>
                  <View style={[styles.barFill, { width: `${m.pct}%` as any, backgroundColor: m.color }]} />
                </View>
                <View style={styles.barFooter}>
                  <Text style={[styles.barPct, { color: m.color }]}>{m.pct}% COMPLETE</Text>
                  <Text style={styles.barRemaining}>{m.total - m.current}G REMAINING</Text>
                </View>
                <View style={styles.macroSources}>
                  {m.sources.map((s) => (
                    <View key={s.label} style={styles.macroSource}>
                      <Text style={styles.macroSourceLabel}>{s.label.toUpperCase()}</Text>
                      <Text style={styles.macroSourceVal}>{s.val}</Text>
                    </View>
                  ))}
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* ── Micronutrients ── */}
        <View style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>MICRONUTRIENTS</Text>
            <Text style={styles.sectionCount}>% OF RDA</Text>
          </View>
          <View style={styles.microList}>
            {MICROS.map((m, i) => (
              <View key={m.num} style={[styles.microRow, i < MICROS.length - 1 && styles.microRowBorder]}>
                <View style={styles.microLeft}>
                  <Text style={styles.microNum}>{m.num}</Text>
                  <View>
                    <Text style={styles.microName}>{m.name}</Text>
                    <Text style={styles.microDetail}>{m.detail}</Text>
                  </View>
                </View>
                <View style={styles.microRight}>
                  <View style={styles.microBarTrack}>
                    <View style={[styles.microBarFill, { width: `${m.pct}%` as any, backgroundColor: m.color }]} />
                  </View>
                  <Text style={[styles.microPct, m.color === colors.error && { color: colors.error }]}>{m.pct}%</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* ── Macro Split ── */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>MACRO SPLIT</Text>
          <View style={styles.splitCard}>
            <View style={styles.splitInner}>
              {/* Donut chart */}
              <View style={styles.donutWrapper}>
                <Svg width={120} height={120} viewBox="0 0 120 120">
                  <G rotation={-90} originX={DCX} originY={DCY}>
                    <Circle cx={DCX} cy={DCY} r={DR} fill="none" stroke="#2a2a2a" strokeWidth={14} />
                    <Circle
                      cx={DCX} cy={DCY} r={DR} fill="none"
                      stroke={colors.primaryContainer} strokeWidth={14}
                      strokeLinecap="butt"
                      strokeDasharray={[P_FILL, DC - P_FILL]}
                      strokeDashoffset={0}
                    />
                    <Circle
                      cx={DCX} cy={DCY} r={DR} fill="none"
                      stroke={colors.tertiary} strokeWidth={14}
                      strokeLinecap="butt"
                      strokeDasharray={[C_FILL, DC - C_FILL]}
                      strokeDashoffset={-P_FILL}
                    />
                    <Circle
                      cx={DCX} cy={DCY} r={DR} fill="none"
                      stroke={colors.secondary} strokeWidth={14}
                      strokeLinecap="butt"
                      strokeDasharray={[F_FILL, DC - F_FILL]}
                      strokeDashoffset={-(P_FILL + C_FILL)}
                    />
                  </G>
                </Svg>
                <View style={[StyleSheet.absoluteFill, styles.donutCenter]} pointerEvents="none">
                  <Text style={styles.donutPct}>95%</Text>
                  <Text style={styles.donutLabel}>BALANCE</Text>
                </View>
              </View>

              {/* Legend */}
              <View style={styles.splitLegend}>
                {SPLIT.map((s) => (
                  <View key={s.label} style={[styles.splitLegendRow, s.label === 'Other' && styles.splitLegendBorder]}>
                    <View style={styles.splitLegendLeft}>
                      <View style={[styles.splitDot, { backgroundColor: s.color }]} />
                      <Text style={[styles.splitLegendLabel, s.muted && { color: colors.onSurfaceVariant }]}>
                        {s.label.toUpperCase()}
                      </Text>
                    </View>
                    <Text style={styles.splitLegendPct}>{s.pct}</Text>
                  </View>
                ))}
              </View>
            </View>
            <Text style={styles.splitFooter}>
              <Text style={{ color: colors.primary }}>// TARGET</Text>
              {' '}30/45/25 · <Text style={{ color: colors.primary }}>// ACTUAL</Text> 28/42/25
            </Text>
          </View>
        </View>

        {/* ── Streak ── */}
        <View style={styles.section}>
          <View style={styles.streakCard}>
            <View style={styles.streakLeft}>
              <View style={styles.streakIconBox}>
                <MaterialIcons name="whatshot" size={20} color={colors.primary} />
              </View>
              <View>
                <Text style={styles.streakEyebrow}>NUTRITION STREAK</Text>
                <Text style={styles.streakValue}>14 days on target</Text>
              </View>
            </View>
            <Text style={styles.streakXp}>+50 XP</Text>
          </View>
        </View>
      </ScrollView>
      <BottomNavBar />
    </View>
  );
}

// ── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: spacing.xl },
  section: { paddingHorizontal: spacing.marginMobile, paddingTop: spacing.lg },

  // Header
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: spacing.marginMobile, paddingVertical: spacing.md,
    backgroundColor: colors.surface, borderBottomWidth: 2, borderBottomColor: colors.surfaceVariant,
  },
  headerBtn: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: colors.surfaceContainerHigh,
    alignItems: 'center', justifyContent: 'center',
  },
  headerCenter: { alignItems: 'center' },
  headerDate: { color: colors.onSurfaceVariant, fontSize: 10, fontFamily: 'JetBrainsMono', letterSpacing: 1, textTransform: 'uppercase' },
  headerTitle: { color: colors.onSurface, fontSize: 14, fontWeight: '600', fontFamily: 'HankenGrotesk' },

  // Summary strip
  summaryCard: {
    backgroundColor: colors.surfaceContainer, borderWidth: 1,
    borderColor: colors.surfaceVariant, borderRadius: radius.xl,
    flexDirection: 'row', padding: spacing.md,
  },
  summaryCol: { flex: 1, paddingHorizontal: 8 },
  summaryDivider: { width: 1, backgroundColor: colors.surfaceVariant },
  summaryLabel: { color: colors.onSurfaceVariant, fontSize: 10, fontFamily: 'JetBrainsMono', letterSpacing: 0.5, textTransform: 'uppercase' },
  summaryValue: { color: colors.onSurface, fontSize: 22, fontWeight: '700', fontFamily: 'HankenGrotesk', lineHeight: 28, marginTop: 2 },
  summaryUnit: { color: colors.onSurfaceVariant, fontSize: 10, fontFamily: 'JetBrainsMono' },

  // Section headers
  sectionHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: spacing.md },
  sectionTitle: { color: colors.onSurfaceVariant, fontSize: 14, fontFamily: 'JetBrainsMono', letterSpacing: 2, marginBottom: spacing.md },
  sectionCount: { color: colors.onSurfaceVariant, fontSize: 10, fontFamily: 'JetBrainsMono', marginBottom: spacing.md },

  // Macro cards
  macroCardList: { gap: spacing.md },
  macroCard: {
    backgroundColor: colors.surfaceContainer, borderWidth: 1,
    borderColor: colors.surfaceVariant, borderRadius: radius.lg, padding: spacing.md,
  },
  macroCardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: spacing.md },
  macroCardLeft: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  macroColorBox: {
    width: 40, height: 40, backgroundColor: colors.surfaceContainerHigh,
    borderWidth: 1, borderColor: colors.outlineVariant,
    alignItems: 'center', justifyContent: 'center',
  },
  macroColorDot: { width: 12, height: 12 },
  macroCardEyebrow: { color: colors.onSurfaceVariant, fontSize: 10, fontFamily: 'JetBrainsMono', letterSpacing: 0.5, marginBottom: 2 },
  macroCardLabel: { color: colors.onSurface, fontSize: 18, fontWeight: '700', fontFamily: 'HankenGrotesk', letterSpacing: -0.3 },
  macroCardRight: { alignItems: 'flex-end' },
  macroCardValue: { color: colors.onSurface, fontSize: 18, fontWeight: '700', fontFamily: 'JetBrainsMono', lineHeight: 22 },
  macroCardUnit: { color: colors.onSurfaceVariant, fontSize: 12 },
  macroCardTotal: { color: colors.onSurfaceVariant, fontSize: 10, fontFamily: 'JetBrainsMono', textTransform: 'uppercase' },
  barTrack: { height: 8, backgroundColor: colors.surfaceContainerHighest, overflow: 'hidden' },
  barFill: { height: '100%' },
  barFooter: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  barPct: { fontSize: 10, fontFamily: 'JetBrainsMono', letterSpacing: 0.5 },
  barRemaining: { color: colors.onSurfaceVariant, fontSize: 10, fontFamily: 'JetBrainsMono', letterSpacing: 0.5 },
  macroSources: {
    flexDirection: 'row', gap: 8, marginTop: spacing.md,
    paddingTop: spacing.md, borderTopWidth: 1, borderTopColor: colors.surfaceVariant,
  },
  macroSource: { flex: 1 },
  macroSourceLabel: { color: colors.onSurfaceVariant, fontSize: 9, fontFamily: 'JetBrainsMono', letterSpacing: 0.5 },
  macroSourceVal: { color: colors.onSurface, fontSize: 12, fontWeight: '700', fontFamily: 'JetBrainsMono', marginTop: 2 },

  // Micronutrients
  microList: {
    backgroundColor: colors.surfaceContainer, borderWidth: 1,
    borderColor: colors.surfaceVariant, borderRadius: radius.lg,
  },
  microRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: spacing.md, gap: spacing.md },
  microRowBorder: { borderBottomWidth: 1, borderBottomColor: colors.surfaceVariant },
  microLeft: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, flex: 1, minWidth: 0 },
  microNum: { color: colors.onSurfaceVariant, fontSize: 10, fontFamily: 'JetBrainsMono', width: 28 },
  microName: { color: colors.onSurface, fontSize: 14, fontWeight: '600', fontFamily: 'HankenGrotesk' },
  microDetail: { color: colors.onSurfaceVariant, fontSize: 10, fontFamily: 'JetBrainsMono', letterSpacing: 0.5, textTransform: 'uppercase', marginTop: 2 },
  microRight: { flexDirection: 'row', alignItems: 'center', gap: 12, width: '42%' as any },
  microBarTrack: { flex: 1, height: 6, backgroundColor: colors.surfaceContainerHighest, overflow: 'hidden' },
  microBarFill: { height: '100%' },
  microPct: { color: colors.onSurface, fontSize: 11, fontFamily: 'JetBrainsMono', width: 36, textAlign: 'right' },

  // Macro split
  splitCard: {
    backgroundColor: colors.surfaceContainer, borderWidth: 1,
    borderColor: colors.surfaceVariant, borderRadius: radius.lg, padding: spacing.lg,
  },
  splitInner: { flexDirection: 'row', alignItems: 'center', gap: spacing.lg },
  donutWrapper: { width: 120, height: 120 },
  donutCenter: { alignItems: 'center', justifyContent: 'center' },
  donutPct: { color: colors.onSurface, fontSize: 20, fontWeight: '800', fontFamily: 'HankenGrotesk', lineHeight: 24 },
  donutLabel: { color: colors.onSurfaceVariant, fontSize: 9, fontFamily: 'JetBrainsMono', letterSpacing: 0.5, textTransform: 'uppercase', marginTop: 2 },
  splitLegend: { flex: 1, gap: 8 },
  splitLegendRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  splitLegendBorder: { paddingTop: 8, borderTopWidth: 1, borderTopColor: colors.surfaceVariant },
  splitLegendLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  splitDot: { width: 10, height: 10 },
  splitLegendLabel: { color: colors.onSurface, fontSize: 11, fontFamily: 'JetBrainsMono', letterSpacing: 0.5 },
  splitLegendPct: { color: colors.onSurfaceVariant, fontSize: 11, fontFamily: 'JetBrainsMono' },
  splitFooter: { color: colors.onSurfaceVariant, fontSize: 10, fontFamily: 'JetBrainsMono', letterSpacing: 0.5, marginTop: spacing.md, paddingTop: spacing.md, borderTopWidth: 1, borderTopColor: colors.surfaceVariant },

  // Streak
  streakCard: {
    backgroundColor: colors.surfaceContainer, borderWidth: 1,
    borderColor: colors.surfaceVariant, borderRadius: radius.lg, padding: spacing.md,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
  },
  streakLeft: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  streakIconBox: {
    width: 40, height: 40, backgroundColor: colors.surfaceContainerHigh,
    borderWidth: 1, borderColor: colors.outlineVariant,
    alignItems: 'center', justifyContent: 'center',
  },
  streakEyebrow: { color: colors.onSurfaceVariant, fontSize: 10, fontFamily: 'JetBrainsMono', letterSpacing: 0.5, textTransform: 'uppercase' },
  streakValue: { color: colors.onSurface, fontSize: 18, fontWeight: '700', fontFamily: 'HankenGrotesk', marginTop: 2 },
  streakXp: { color: colors.primary, fontSize: 11, fontFamily: 'JetBrainsMono', letterSpacing: 1, textTransform: 'uppercase' },
});
