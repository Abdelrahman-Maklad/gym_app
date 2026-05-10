import { PropsWithChildren, ReactNode } from 'react';
import { Pressable, StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { LucideIcon } from 'lucide-react-native';
import { colors, fonts, radii, shared } from '../theme';

type ButtonProps = PropsWithChildren<{
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
  accessibilityHint?: string;
}>;

export function PrimaryButton({ children, onPress, style, accessibilityLabel, accessibilityHint }: ButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityHint={accessibilityHint}
      disabled={!onPress}
      accessibilityState={{ disabled: !onPress }}
      onPress={onPress}
      style={({ pressed }) => [pressed && styles.pressed, style]}
    >
      <LinearGradient colors={[colors.primary, colors.electric]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.primary}>
        <Text style={styles.primaryText}>{children}</Text>
      </LinearGradient>
    </Pressable>
  );
}

export function SecondaryButton({ children, onPress, style, accessibilityLabel, accessibilityHint }: ButtonProps) {
  const textOnly = typeof children === 'string' || typeof children === 'number';
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityHint={accessibilityHint}
      disabled={!onPress}
      accessibilityState={{ disabled: !onPress }}
      onPress={onPress}
      style={({ pressed }) => [styles.secondary, pressed && styles.pressed, style]}
    >
      {textOnly ? <Text style={styles.secondaryText}>{children}</Text> : <View style={styles.secondaryNode}>{children}</View>}
    </Pressable>
  );
}

type CircleIconButtonProps = {
  icon: LucideIcon;
  onPress?: () => void;
  active?: boolean;
  label?: string;
  size?: number;
  style?: StyleProp<ViewStyle>;
  children?: ReactNode;
};

export function CircleIconButton({ icon: Icon, onPress, active, label, size = 44, style, children }: CircleIconButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={!onPress}
      accessibilityState={{ disabled: !onPress, selected: !!active }}
      onPress={onPress}
      style={({ pressed }) => [
        styles.circle,
        { width: size, height: size, borderRadius: size / 2 },
        active && styles.circleActive,
        pressed && styles.pressed,
        style,
      ]}
    >
      <Icon size={20} color={active ? colors.text : colors.secondaryText} strokeWidth={2.2} />
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  primary: {
    minHeight: 48,
    borderRadius: radii.button,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  ...shared.shadowGlow,
  },
  primaryText: {
    color: colors.primaryInk,
    fontFamily: fonts.display,
    fontSize: 15,
    fontWeight: '900',
    textTransform: 'uppercase',
    letterSpacing: 0,
  },
  secondary: {
    minHeight: 48,
    borderRadius: radii.button,
    borderWidth: 1,
    borderColor: colors.surfaceBorder,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 22,
  },
  secondaryText: {
    color: colors.cyan,
    fontFamily: fonts.display,
    fontSize: 14,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  secondaryNode: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  circle: {
    minWidth: 44,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.surfaceBorder,
    backgroundColor: colors.surface,
  },
  circleActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
    ...shared.shadowGlow,
  },
  pressed: {
    opacity: 0.76,
    transform: [{ scale: 0.98 }],
  },
});
