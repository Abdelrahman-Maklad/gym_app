import { Pressable, StyleSheet, Text } from 'react-native';
import { Languages } from 'lucide-react-native';
import { useLanguage } from '../context/LanguageContext';
import { colors, spacing } from '../theme';

export function LanguageToggle() {
  const { language, toggleLanguage, t } = useLanguage();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={t('Switch app language', 'تبديل لغة التطبيق')}
      onPress={toggleLanguage}
      style={({ pressed }) => [styles.toggle, pressed && styles.pressed]}
    >
      <Languages size={18} color={colors.primaryInk} strokeWidth={2.4} />
      <Text style={styles.code}>{language.toUpperCase()}</Text>
    </Pressable>
  );
}

export function LanguagePill() {
  const { language, toggleLanguage } = useLanguage();
  return (
    <Text onPress={toggleLanguage} style={styles.pill}>
      {language === 'en' ? 'AR' : 'EN'}
    </Text>
  );
}

const styles = StyleSheet.create({
  pill: {
    color: colors.text,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0,
  },
  code: {
    color: colors.primaryInk,
    fontSize: 9,
    fontWeight: '900',
    lineHeight: 10,
    marginTop: 1,
  },
  toggle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.text,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  pressed: {
    opacity: 0.76,
    transform: [{ scale: 0.98 }],
  },
});
