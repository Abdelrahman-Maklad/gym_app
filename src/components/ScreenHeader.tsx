import { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ArrowLeft, ArrowRight } from 'lucide-react-native';
import { CircleIconButton } from './Buttons';
import { LanguageToggle } from './LanguageToggle';
import { useLanguage } from '../context/LanguageContext';
import { colors, fonts, spacing } from '../theme';

type ScreenHeaderProps = {
  title: string;
  subtitle?: string;
  navigation?: { goBack: () => void };
  showBack?: boolean;
  rightAccessory?: ReactNode;
};

export function ScreenHeader({ title, subtitle, navigation, showBack, rightAccessory }: ScreenHeaderProps) {
  const { isRTL, t } = useLanguage();
  const BackIcon = isRTL ? ArrowRight : ArrowLeft;

  return (
    <View style={[styles.root, isRTL && styles.rootRtl]}>
      <View style={[styles.left, isRTL && styles.leftRtl]}>
        {showBack && navigation ? <CircleIconButton icon={BackIcon} onPress={() => navigation.goBack()} label={t('Go back', 'الرجوع')} /> : null}
        <View style={styles.titleBlock}>
          <Text style={[styles.title, isRTL && styles.textRtl]}>{title}</Text>
          {subtitle ? <Text style={[styles.subtitle, isRTL && styles.textRtl]}>{subtitle}</Text> : null}
        </View>
      </View>
      <View style={[styles.actions, isRTL && styles.actionsRtl]}>
        {rightAccessory}
        <LanguageToggle />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
    gap: spacing.md,
  },
  rootRtl: {
    flexDirection: 'row-reverse',
  },
  left: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  leftRtl: {
    flexDirection: 'row-reverse',
  },
  titleBlock: {
    flex: 1,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  actionsRtl: {
    flexDirection: 'row-reverse',
  },
  title: {
    color: colors.text,
    fontFamily: fonts.display,
    fontSize: 29,
    fontWeight: '900',
    letterSpacing: 0,
    textTransform: 'uppercase',
  },
  subtitle: {
    color: colors.secondaryText,
    fontSize: 12,
    lineHeight: 20,
    marginTop: 3,
  },
  textRtl: {
    textAlign: 'right',
    writingDirection: 'rtl',
  },
});
