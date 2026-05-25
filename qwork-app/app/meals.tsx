import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import Svg, { Circle, Line, G, Path } from 'react-native-svg';
import TopAppBar from '../components/TopAppBar';
import BottomNavBar from '../components/BottomNavBar';
import { colors, spacing, radius } from '../lib/theme';

type MIName = React.ComponentProps<typeof MaterialIcons>['name'];

// ── Calorie ring geometry ────────────────────────────────────────────────────
const R = 100;
const CX = 120;
const CY = 120;
const CIRC = 2 * Math.PI * R; // 628.318

const PCT = 0.77;
const FILLED = CIRC * PCT;
const EMPTY = CIRC * (1 - PCT);
const CAP_SIZE = CIRC * 0.005; // tiny bright notch at the progress endpoint
const CAP_GAP = CIRC - CAP_SIZE;
const CAP_OFFSET = -(FILLED - CAP_SIZE / 2);

// 60 tick marks around the ring
const TICKS = Array.from({ length: 60 }, (_, i) => {
  const angle = (i * 6 - 90) * (Math.PI / 180);
  const isMajor = i % 5 === 0;
  const r1 = isMajor ? 114 : 110;
  const r2 = 116;
  return {
    x1: CX + Math.cos(angle) * r1,
    y1: CY + Math.sin(angle) * r1,
    x2: CX + Math.cos(angle) * r2,
    y2: CY + Math.sin(angle) * r2,
    isMajor,
  };
});

// ── Mock data ────────────────────────────────────────────────────────────────
const DAYS = [
  { label: 'MON', num: '21', active: false, future: false },
  { label: 'TUE', num: '22', active: false, future: false },
  { label: 'WED', num: '23', active: false, future: false },
  { label: 'THU', num: '24', active: false, future: false },
  { label: 'FRI', num: '25', active: false, future: false },
  { label: 'THU', num: '26', active: true,  future: false },
  { label: 'SAT', num: '27', active: false, future: true  },
];

const MACROS = [
  { label: 'Protein', current: 128, total: 180, pct: 71, color: colors.primaryContainer },
  { label: 'Carbs',   current: 194, total: 240, pct: 81, color: colors.tertiary },
  { label: 'Fat',     current: 52,  total: 72,  pct: 72, color: colors.secondary },
];

const MEALS: {
  id: string; time: string; type: string; name: string;
  desc: string; kcal: number; icon: MIName;
  protein: number; carbs: number; fat: number;
}[] = [
  {
    id: '1', time: '07:42', type: 'Breakfast',
    name: 'Oat Bowl & Eggs', desc: 'Steel-cut oats, 3 egg whites, blueberries',
    kcal: 512, icon: 'free-breakfast', protein: 32, carbs: 58, fat: 14,
  },
  {
    id: '2', time: '12:18', type: 'Lunch',
    name: 'Grilled Chicken Rice Bowl', desc: 'Chicken breast, jasmine rice, avocado, broccoli',
    kcal: 724, icon: 'restaurant', protein: 58, carbs: 72, fat: 22,
  },
  {
    id: '3', time: '15:30', type: 'Snack',
    name: 'Whey Shake & Banana', desc: 'Whey isolate 30g, almond milk, banana',
    kcal: 311, icon: 'blender', protein: 28, carbs: 32, fat: 6,
  },
];

// ── Screen ───────────────────────────────────────────────────────────────────
export default function MealsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <TopAppBar />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Date header ── */}
        <View style={styles.dateSection}>
          <View style={styles.dateSectionHeader}>
            <View>
              <Text style={styles.dateEyebrow}>TODAY · OCT 26, 2023</Text>
              <Text style={styles.dateTitle}>Daily Intake</Text>
            </View>
            <TouchableOpacity style={styles.calBtn} activeOpacity={0.8}>
              <MaterialIcons name="today" size={20} color={colors.onSurface} />
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.pillsScroll}
            contentContainerStyle={styles.pillsContent}
          >
            {DAYS.map((d, i) => (
              <TouchableOpacity
                key={i}
                style={[styles.pill, d.active && styles.pillActive, d.future && styles.pillFuture]}
                activeOpacity={0.7}
              >
                <Text style={[styles.pillLabel, d.active && styles.pillTextActive]}>{d.label}</Text>
                <Text style={[styles.pillNum,   d.active && styles.pillTextActive]}>{d.num}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* ── Calorie tracker ── */}
        <View style={styles.section}>
          <View style={styles.trackerCard}>
            <View style={styles.trackerHeader}>
              <View>
                <Text style={styles.eyebrow}>ENERGY BUDGET</Text>
                <Text style={styles.trackerTitle}>Calorie Tracker</Text>
              </View>
              <View style={styles.goalBadge}>
                <Text style={styles.goalBadgeText}>77% OF GOAL</Text>
              </View>
            </View>

            {/* Ring */}
            <View style={styles.ringWrapper}>
              <Svg width={240} height={240} viewBox="0 0 240 240">
                <G>
                  {TICKS.map((t, i) => (
                    <Line
                      key={i}
                      x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2}
                      stroke={t.isMajor ? colors.outline : colors.outlineVariant}
                      strokeWidth={t.isMajor ? 1.5 : 1}
                    />
                  ))}
                </G>
                <G rotation={-90} originX={CX} originY={CY}>
                  <Circle cx={CX} cy={CY} r={R} fill="none" stroke="#2a2a2a" strokeWidth={14} />
                  <Circle cx={CX} cy={CY} r={80} fill="none" stroke="#1c1b1b" strokeWidth={1} />
                  <Circle
                    cx={CX} cy={CY} r={R} fill="none"
                    stroke={colors.primaryContainer} strokeWidth={14}
                    strokeLinecap="butt"
                    strokeDasharray={[FILLED, EMPTY]}
                    strokeDashoffset={0}
                  />
                  <Circle
                    cx={CX} cy={CY} r={R} fill="none"
                    stroke={colors.primary} strokeWidth={14}
                    strokeDasharray={[CAP_SIZE, CAP_GAP]}
                    strokeDashoffset={CAP_OFFSET}
                  />
                </G>
                <G stroke={colors.primaryContainer} strokeWidth={1.5} fill="none">
                  <Path d="M 10 30 L 10 10 L 30 10" />
                  <Path d="M 210 10 L 230 10 L 230 30" />
                  <Path d="M 230 210 L 230 230 L 210 230" />
                  <Path d="M 30 230 L 10 230 L 10 210" />
                </G>
              </Svg>
              <View style={[StyleSheet.absoluteFill, styles.ringCenter]} pointerEvents="none">
                <Text style={styles.ringSubLabel}>Consumed</Text>
                <Text style={styles.ringValue}>1,847</Text>
                <Text style={styles.ringTotalLabel}>/ 2,400 KCAL</Text>
                <View style={styles.ringRemainingBadge}>
                  <View style={styles.ringRemainingDot} />
                  <Text style={styles.ringRemainingText}>553 LEFT</Text>
                </View>
              </View>
            </View>

            {/* Macro mini-bars */}
            <View style={styles.divider} />
            <View style={styles.macroRow}>
              {MACROS.map((m) => (
                <View key={m.label} style={styles.macroItem}>
                  <View style={styles.macroItemTop}>
                    <Text style={styles.macroLabel}>{m.label.toUpperCase()}</Text>
                    <Text style={styles.macroValue}>
                      {m.current}
                      <Text style={styles.macroTotalTxt}>/{m.total}g</Text>
                    </Text>
                  </View>
                  <View style={styles.macroTrack}>
                    <View style={[styles.macroFill, { width: `${m.pct}%` as any, backgroundColor: m.color }]} />
                  </View>
                  <Text style={[styles.macroPct, { color: m.color }]}>{m.pct}%</Text>
                </View>
              ))}
            </View>

            {/* View details CTA */}
            <TouchableOpacity
              style={styles.detailsBtn}
              onPress={() => router.push('/nutrition-details')}
              activeOpacity={0.8}
            >
              <View style={styles.detailsBtnLeft}>
                <MaterialIcons name="insert-chart" size={18} color={colors.primary} />
                <Text style={styles.detailsBtnText}>VIEW NUTRITION DETAILS</Text>
              </View>
              <MaterialIcons name="chevron-right" size={22} color={colors.primary} />
            </TouchableOpacity>
          </View>
        </View>

        {/* ── Today's Meals ── */}
        <View style={styles.section}>
          <View style={styles.mealsSectionRow}>
            <Text style={styles.sectionTitle}>TODAY'S MEALS</Text>
            <TouchableOpacity activeOpacity={0.7}>
              <Text style={styles.logMealCta}>+ Log meal</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.mealList}>
            {MEALS.map((meal) => (
              <TouchableOpacity
                key={meal.id}
                style={styles.mealCard}
                activeOpacity={0.8}
                onPress={() => router.push('/nutrition-details')}
              >
                <View style={styles.mealCardTop}>
                  <View style={styles.mealIconBox}>
                    <MaterialIcons name={meal.icon} size={22} color={colors.primary} />
                  </View>
                  <View style={styles.mealInfo}>
                    <View style={styles.mealMeta}>
                      <Text style={styles.mealMetaTxt}>{meal.time}</Text>
                      <View style={styles.metaDot} />
                      <Text style={styles.mealMetaTxt}>{meal.type.toUpperCase()}</Text>
                    </View>
                    <Text style={styles.mealName} numberOfLines={1}>{meal.name}</Text>
                    <Text style={styles.mealDesc} numberOfLines={1}>{meal.desc}</Text>
                  </View>
                  <View style={styles.mealKcal}>
                    <Text style={styles.mealKcalVal}>{meal.kcal}</Text>
                    <Text style={styles.mealKcalLbl}>KCAL</Text>
                  </View>
                </View>
                <View style={styles.mealMacroRow}>
                  <Text style={styles.mealMacroTxt}>
                    <Text style={{ color: colors.primaryContainer }}>P</Text> {meal.protein}g
                  </Text>
                  <Text style={styles.mealMacroTxt}>
                    <Text style={{ color: colors.tertiary }}>C</Text> {meal.carbs}g
                  </Text>
                  <Text style={styles.mealMacroTxt}>
                    <Text style={{ color: colors.secondary }}>F</Text> {meal.fat}g
                  </Text>
                </View>
              </TouchableOpacity>
            ))}

            {/* Dinner placeholder */}
            <TouchableOpacity style={styles.dinnerCard} activeOpacity={0.8}>
              <View style={styles.dinnerLeft}>
                <View style={styles.dinnerIconBox}>
                  <MaterialIcons name="add" size={22} color={colors.onSurfaceVariant} />
                </View>
                <View>
                  <Text style={styles.dinnerType}>DINNER</Text>
                  <Text style={styles.dinnerCta}>Log dinner</Text>
                </View>
              </View>
              <Text style={styles.dinnerRemaining}>~553 KCAL LEFT</Text>
            </TouchableOpacity>
          </View>

          {/* Hydration card */}
          <View style={styles.hydrationCard}>
            <View style={styles.hydrationContent}>
              <Text style={styles.hydrationEyebrow}>HYDRATION QUEST</Text>
              <Text style={styles.hydrationTitle}>2.1L of 3L logged</Text>
              <View style={styles.hydrationBars}>
                {Array.from({ length: 7 }, (_, i) => (
                  <View key={i} style={[styles.hydrationBar, i >= 5 && styles.hydrationBarDim]} />
                ))}
              </View>
              <TouchableOpacity style={styles.hydrationBtn} activeOpacity={0.8}>
                <Text style={styles.hydrationBtnTxt}>+ LOG WATER</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.hydrationWatermark}>
              <MaterialIcons name="opacity" size={120} color={colors.onPrimaryContainer} />
            </View>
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

  // Date / day pills
  dateSection: { paddingTop: spacing.md, paddingBottom: spacing.sm },
  dateSectionHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: spacing.marginMobile, marginBottom: spacing.sm,
  },
  dateEyebrow: { color: colors.primary, fontSize: 12, fontFamily: 'JetBrainsMono', letterSpacing: 1 },
  dateTitle: { color: colors.onSurface, fontSize: 28, fontWeight: '700', fontFamily: 'HankenGrotesk', letterSpacing: -0.5, marginTop: 2 },
  calBtn: {
    width: 40, height: 40, backgroundColor: colors.surfaceContainer,
    borderWidth: 1, borderColor: colors.surfaceVariant,
    alignItems: 'center', justifyContent: 'center',
  },
  pillsScroll: { marginTop: spacing.sm },
  pillsContent: { paddingHorizontal: spacing.marginMobile, gap: spacing.sm },
  pill: {
    alignItems: 'center', paddingHorizontal: 12, paddingVertical: 8,
    backgroundColor: colors.surfaceContainer,
    borderWidth: 1, borderColor: colors.surfaceVariant, borderRadius: radius.sm,
  },
  pillActive: { backgroundColor: colors.primaryContainer, borderColor: colors.primaryContainer, borderWidth: 2 },
  pillFuture: { opacity: 0.5 },
  pillLabel: { color: colors.onSurfaceVariant, fontSize: 10, fontFamily: 'JetBrainsMono', letterSpacing: 1 },
  pillNum: { color: colors.onSurface, fontSize: 14, fontWeight: '700', fontFamily: 'JetBrainsMono' },
  pillTextActive: { color: colors.onPrimaryContainer },

  // Tracker card
  trackerCard: {
    backgroundColor: colors.surfaceContainer, borderWidth: 1,
    borderColor: colors.surfaceVariant, borderRadius: radius.xl, padding: spacing.lg,
  },
  trackerHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: spacing.md },
  eyebrow: { color: colors.primary, fontSize: 12, fontFamily: 'JetBrainsMono', letterSpacing: 1, marginBottom: 4 },
  trackerTitle: { color: colors.onSurface, fontSize: 20, fontWeight: '700', fontFamily: 'HankenGrotesk' },
  goalBadge: { borderWidth: 1, borderColor: colors.surfaceVariant, paddingHorizontal: 8, paddingVertical: 4, borderRadius: radius.sm },
  goalBadgeText: { color: colors.onSurfaceVariant, fontSize: 11, fontFamily: 'JetBrainsMono', letterSpacing: 0.5 },

  // Ring
  ringWrapper: { width: 240, height: 240, alignSelf: 'center', marginVertical: spacing.md },
  ringCenter: { alignItems: 'center', justifyContent: 'center' },
  ringSubLabel: { color: colors.onSurfaceVariant, fontSize: 10, fontFamily: 'JetBrainsMono', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 4 },
  ringValue: { color: colors.onSurface, fontSize: 44, fontWeight: '800', fontFamily: 'HankenGrotesk', letterSpacing: -1, lineHeight: 48 },
  ringTotalLabel: { color: colors.onSurfaceVariant, fontSize: 12, fontFamily: 'JetBrainsMono', letterSpacing: 0.5, textTransform: 'uppercase', marginTop: 4 },
  ringRemainingBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    borderWidth: 1, borderColor: colors.primaryContainer,
    paddingHorizontal: 8, paddingVertical: 3, borderRadius: radius.sm, marginTop: 8,
  },
  ringRemainingDot: { width: 6, height: 6, backgroundColor: colors.primaryContainer, borderRadius: 3 },
  ringRemainingText: { color: colors.primary, fontSize: 10, fontFamily: 'JetBrainsMono', letterSpacing: 1, textTransform: 'uppercase' },

  // Macro bars
  divider: { height: 1, backgroundColor: colors.surfaceVariant, marginBottom: spacing.md },
  macroRow: { flexDirection: 'row', gap: spacing.md, marginBottom: spacing.md },
  macroItem: { flex: 1 },
  macroItemTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 6 },
  macroLabel: { color: colors.onSurfaceVariant, fontSize: 11, fontFamily: 'JetBrainsMono', letterSpacing: 0.5 },
  macroValue: { color: colors.onSurface, fontSize: 10, fontFamily: 'JetBrainsMono' },
  macroTotalTxt: { color: colors.onSurfaceVariant },
  macroTrack: { height: 6, backgroundColor: colors.surfaceContainerHighest, overflow: 'hidden' },
  macroFill: { height: '100%' },
  macroPct: { fontSize: 10, fontFamily: 'JetBrainsMono', marginTop: 4 },

  // Details button
  detailsBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: colors.surfaceContainerHigh, borderWidth: 1, borderColor: colors.surfaceVariant,
    borderRadius: radius.sm, paddingHorizontal: spacing.md, paddingVertical: 12,
  },
  detailsBtnLeft: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  detailsBtnText: { color: colors.onSurface, fontSize: 12, fontFamily: 'JetBrainsMono', letterSpacing: 0.5 },

  // Meals section
  mealsSectionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.md },
  sectionTitle: { color: colors.onSurfaceVariant, fontSize: 14, fontFamily: 'JetBrainsMono', letterSpacing: 2 },
  logMealCta: { color: colors.primary, fontSize: 12, fontFamily: 'JetBrainsMono', letterSpacing: 1 },
  mealList: { gap: spacing.md },

  // Meal card
  mealCard: {
    backgroundColor: colors.surfaceContainer, borderWidth: 1,
    borderColor: colors.surfaceVariant, borderRadius: radius.lg, padding: spacing.md,
  },
  mealCardTop: { flexDirection: 'row', alignItems: 'flex-start' },
  mealIconBox: {
    width: 48, height: 48, backgroundColor: colors.surfaceContainerHighest,
    borderWidth: 1, borderColor: colors.outlineVariant,
    alignItems: 'center', justifyContent: 'center', marginRight: spacing.md,
  },
  mealInfo: { flex: 1, minWidth: 0 },
  mealMeta: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 2 },
  metaDot: { width: 4, height: 4, backgroundColor: colors.onSurfaceVariant, borderRadius: 2 },
  mealMetaTxt: { color: colors.onSurfaceVariant, fontSize: 10, fontFamily: 'JetBrainsMono', letterSpacing: 0.5 },
  mealName: { color: colors.onSurface, fontSize: 17, fontWeight: '600', fontFamily: 'HankenGrotesk', marginBottom: 2 },
  mealDesc: { color: colors.onSurfaceVariant, fontSize: 13, fontFamily: 'HankenGrotesk' },
  mealKcal: { alignItems: 'flex-end', paddingLeft: 8 },
  mealKcalVal: { color: colors.primary, fontSize: 14, fontWeight: '700', fontFamily: 'JetBrainsMono' },
  mealKcalLbl: { color: colors.onSurfaceVariant, fontSize: 10, fontFamily: 'JetBrainsMono' },
  mealMacroRow: { flexDirection: 'row', gap: 12, marginTop: 12, paddingTop: 12, borderTopWidth: 1, borderTopColor: colors.surfaceVariant },
  mealMacroTxt: { color: colors.onSurfaceVariant, fontSize: 10, fontFamily: 'JetBrainsMono' },

  // Dinner placeholder
  dinnerCard: {
    backgroundColor: colors.surfaceContainerLow, borderWidth: 1,
    borderColor: colors.surfaceVariant, borderStyle: 'dashed',
    borderRadius: radius.lg, padding: spacing.md,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
  },
  dinnerLeft: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  dinnerIconBox: {
    width: 48, height: 48, backgroundColor: colors.surfaceContainer,
    borderWidth: 1, borderColor: colors.outlineVariant,
    alignItems: 'center', justifyContent: 'center',
  },
  dinnerType: { color: colors.onSurfaceVariant, fontSize: 10, fontFamily: 'JetBrainsMono', letterSpacing: 1 },
  dinnerCta: { color: colors.onSurfaceVariant, fontSize: 15, fontWeight: '600', fontFamily: 'HankenGrotesk' },
  dinnerRemaining: { color: colors.onSurfaceVariant, fontSize: 10, fontFamily: 'JetBrainsMono', letterSpacing: 0.5 },

  // Hydration card
  hydrationCard: {
    marginTop: spacing.xl, backgroundColor: colors.primaryContainer,
    borderRadius: radius.xl, padding: spacing.lg,
    flexDirection: 'row', overflow: 'hidden', position: 'relative',
  },
  hydrationContent: { flex: 1, maxWidth: '65%' as any },
  hydrationEyebrow: { color: colors.onPrimaryContainer, fontSize: 10, fontFamily: 'JetBrainsMono', letterSpacing: 1, opacity: 0.8, marginBottom: 4 },
  hydrationTitle: { color: colors.onPrimaryContainer, fontSize: 20, fontWeight: '700', fontFamily: 'HankenGrotesk', marginBottom: 12 },
  hydrationBars: { flexDirection: 'row', gap: 4, marginBottom: 12 },
  hydrationBar: { flex: 1, height: 6, backgroundColor: colors.onPrimaryContainer },
  hydrationBarDim: { opacity: 0.5 },
  hydrationBtn: { backgroundColor: colors.onPrimaryContainer, paddingHorizontal: spacing.md, paddingVertical: spacing.sm, alignSelf: 'flex-start' },
  hydrationBtnTxt: { color: colors.primaryFixed, fontSize: 12, fontFamily: 'JetBrainsMono', letterSpacing: 1, fontWeight: '500' },
  hydrationWatermark: { position: 'absolute', right: -24, bottom: -24, opacity: 0.2 },
});
