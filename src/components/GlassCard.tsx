import { PropsWithChildren } from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { colors, radii } from '../theme';

type GlassCardProps = PropsWithChildren<{
  style?: StyleProp<ViewStyle>;
  strong?: boolean;
}>;

export function GlassCard({ children, style, strong }: GlassCardProps) {
  return (
    <View style={[styles.wrap, strong ? styles.wrapStrong : styles.wrapBase, style]}>
      <View style={styles.content}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    borderRadius: radii.card,
    borderWidth: 1,
    overflow: 'hidden',
  },
  wrapBase: {
    borderColor: colors.surfaceBorder,
    backgroundColor: colors.surfaceMuted,
  },
  wrapStrong: {
    borderColor: colors.accentBorder,
    backgroundColor: colors.surfaceStrong,
  },
  content: {
    position: 'relative',
  },
});
