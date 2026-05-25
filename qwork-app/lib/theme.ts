export const colors = {
  background: '#131313',
  surface: '#131313',
  surfaceContainer: '#201f1f',
  surfaceContainerHigh: '#2a2a2a',
  surfaceContainerHighest: '#353534',
  surfaceVariant: '#353534',
  surfaceBright: '#393939',
  outlineVariant: '#414754',
  outline: '#8b90a0',
  onSurface: '#e5e2e1',
  onSurfaceVariant: '#c1c6d7',
  primary: '#adc7ff',
  primaryContainer: '#4a8eff',
  onPrimary: '#002e68',
  onPrimaryContainer: '#00285b',
  primaryFixed: '#d8e2ff',
  tertiary: '#ffb695',
  tertiaryContainer: '#ef6719',
  secondary: '#c8c6c5',
  secondaryContainer: '#474746',
  error: '#ffb4ab',
  surfaceContainerLow: '#1c1b1b',
  surfaceContainerLowest: '#0e0e0e',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 40,
  marginMobile: 16,
} as const;

export const radius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
} as const;

export const fonts = {
  grotesk: 'HankenGrotesk',
  groteskBold: 'HankenGrotesk-Bold',
  groteskSemiBold: 'HankenGrotesk-SemiBold',
  mono: 'JetBrainsMono',
} as const;
