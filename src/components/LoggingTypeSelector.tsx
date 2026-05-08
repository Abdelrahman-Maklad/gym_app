import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fonts, spacing } from '../theme';
import { useLanguage } from '../context/LanguageContext';

export const loggingTypes = [
  { id: 'traditional', en: 'Traditional Weight', ar: 'وزن تقليدي' },
  { id: 'cable', en: 'Cable Stack Number', ar: 'رقم جهاز الكابل' },
  { id: 'plates', en: 'Plates Count', ar: 'عدد الطارات' },
  { id: 'band', en: 'Band Color', ar: 'لون الباند' },
] as const;

export type LoggingType = (typeof loggingTypes)[number]['id'];

type LoggingTypeSelectorProps = {
  value: LoggingType;
  onChange: (value: LoggingType) => void;
};

export function LoggingTypeSelector({ value, onChange }: LoggingTypeSelectorProps) {
  const { language, isRTL, t } = useLanguage();
  return (
    <View style={[styles.root, isRTL && styles.rtl]}>
      {loggingTypes.map((type) => {
        const active = value === type.id;
        const label = language === 'ar' ? type.ar : type.en;
        return (
          <Pressable
            key={type.id}
            accessibilityRole="radio"
            accessibilityLabel={label}
            accessibilityHint={t('Select logging method', 'اختر طريقة التسجيل')}
            accessibilityState={{ selected: active }}
            onPress={() => onChange(type.id)}
            style={[styles.item, active && styles.active]}
          >
            <Text style={[styles.label, active && styles.activeLabel]}>{label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  rtl: {
    flexDirection: 'row-reverse',
  },
  item: {
    minHeight: 44,
    borderRadius: 2,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    backgroundColor: 'rgba(0,0,0,0.52)',
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  active: {
    backgroundColor: 'rgba(200,255,0,0.18)',
    borderColor: 'rgba(200,255,0,0.52)',
  },
  label: {
    color: colors.secondaryText,
    fontFamily: fonts.display,
    fontSize: 13,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  activeLabel: {
    color: colors.text,
  },
});
