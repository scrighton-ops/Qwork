import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { colors, spacing } from '../lib/theme';

export default function TopAppBar() {
  return (
    <View style={styles.container}>
      <View style={styles.logo}>
        <Text style={styles.logoQ}>Q</Text>
        <Text style={styles.logoWork}>work</Text>
      </View>
      <TouchableOpacity style={styles.profileButton} activeOpacity={0.8}>
        <MaterialIcons name="person" size={22} color={colors.onSurface} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderBottomWidth: 2,
    borderBottomColor: colors.surfaceVariant,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.marginMobile,
    paddingVertical: spacing.md,
  },
  logo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoQ: {
    color: '#3B82F6',
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  logoWork: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  profileButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surfaceContainerHigh,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
