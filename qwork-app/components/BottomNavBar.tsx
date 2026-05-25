import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter, usePathname } from 'expo-router';
import { colors, spacing } from '../lib/theme';

type Tab = 'home' | 'workout' | 'meals' | 'settings';
type MaterialIconName = React.ComponentProps<typeof MaterialIcons>['name'];

interface NavItem {
  key: Tab;
  label: string;
  icon: MaterialIconName;
  route: string;
}

const NAV_ITEMS: NavItem[] = [
  { key: 'home',    label: 'Home',    icon: 'home',           route: '/'        },
  { key: 'workout', label: 'Workout', icon: 'fitness-center', route: '/workout' },
  { key: 'meals',   label: 'Meals',   icon: 'restaurant',     route: '/meals'   },
  { key: 'settings',label: 'Settings',icon: 'settings',       route: '/settings'},
];

const PATH_TO_TAB: Record<string, Tab> = {
  '/':        'home',
  '/workout': 'workout',
  '/meals':   'meals',
  '/settings':'settings',
};

export default function BottomNavBar() {
  const router = useRouter();
  const pathname = usePathname();
  const activeTab = PATH_TO_TAB[pathname] ?? 'home';

  return (
    <View style={styles.container}>
      {NAV_ITEMS.map((item) => {
        const isActive = item.key === activeTab;
        return (
          <TouchableOpacity
            key={item.key}
            style={[styles.tab, isActive && styles.tabActive]}
            onPress={() => router.navigate(item.route as any)}
            activeOpacity={0.7}
          >
            <MaterialIcons
              name={item.icon}
              size={24}
              color={isActive ? colors.primary : colors.onSurfaceVariant}
            />
            <Text style={[styles.label, isActive && styles.labelActive]}>
              {item.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.surfaceContainer,
    borderTopWidth: 2,
    borderTopColor: colors.surfaceVariant,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: spacing.sm + 2,
    paddingBottom: spacing.md,
    gap: 2,
  },
  tabActive: {
    borderTopWidth: 3,
    borderTopColor: colors.primary,
    paddingTop: spacing.sm - 1,
  },
  label: {
    color: colors.onSurfaceVariant,
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: 1,
    fontFamily: 'JetBrainsMono',
  },
  labelActive: {
    color: colors.primary,
  },
});
