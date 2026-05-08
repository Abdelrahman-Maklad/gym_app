import { StyleSheet } from 'react-native';

export const colors = {
  background: '#05070A',
  deepNavy: '#111315',
  darkBlue: '#1A1D20',
  primary: '#C8FF00',
  electric: '#9DFF00',
  cyan: '#C8FF00',
  primaryInk: '#080A08',
  text: '#FFFFFF',
  secondaryText: 'rgba(255,255,255,0.72)',
  mutedText: 'rgba(255,255,255,0.50)',
  surface: 'rgba(10,12,11,0.90)',
  surfaceStrong: 'rgba(14,17,14,0.94)',
  surfaceBorder: 'rgba(255,255,255,0.10)',
  accentBorder: 'rgba(255,255,255,0.14)',
  accentSoft: 'rgba(200,255,0,0.16)',
  glass: 'rgba(10,10,10,0.50)',
  glassStrong: 'rgba(18,18,18,0.64)',
  glassBorder: 'rgba(255,255,255,0.16)',
  warning: '#FBBF24',
  success: '#34D399',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
};

export const radii = {
  card: 10,
  exercise: 8,
  button: 2,
  circle: 999,
};

export const fonts = {
  display: 'BadeenDisplay',
  body: 'BadeenDisplay',
};

export const shared = StyleSheet.create({
  shadowGlow: {
    shadowColor: colors.primary,
    shadowOpacity: 0.18,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  softShadow: {
    shadowColor: '#000',
    shadowOpacity: 0.36,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 14 },
    elevation: 8,
  },
});
