import { StyleSheet } from 'react-native';

export const colors = {
  background: '#070A08',
  backgroundElevated: '#101512',
  deepNavy: '#111315',
  darkBlue: '#1A1D20',
  primary: '#D6D36D',
  electric: '#B7C15A',
  cyan: '#D6D36D',
  primaryInk: '#11130C',
  text: '#F5F4EE',
  secondaryText: 'rgba(245,244,238,0.74)',
  mutedText: 'rgba(245,244,238,0.52)',
  surface: '#121714',
  surfaceStrong: '#171D19',
  surfaceMuted: '#1C231E',
  surfaceBorder: 'rgba(245,244,238,0.10)',
  accentBorder: 'rgba(214,211,109,0.28)',
  accentSoft: 'rgba(214,211,109,0.14)',
  glass: 'rgba(18,23,20,0.78)',
  glassStrong: 'rgba(20,26,22,0.9)',
  glassBorder: 'rgba(245,244,238,0.14)',
  overlaySoft: 'rgba(7,10,8,0.34)',
  overlayStrong: 'rgba(7,10,8,0.78)',
  warning: '#D7A446',
  success: '#78C18B',
  successStrong: '#5EA874',
  shadow: '#030403',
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
