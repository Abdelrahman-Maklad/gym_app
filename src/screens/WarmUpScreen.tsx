import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Activity, CircleDot } from 'lucide-react-native';
import { GradientBackground } from '../components/GradientBackground';
import { GlassCard } from '../components/GlassCard';
import { PrimaryButton } from '../components/Buttons';
import { ScreenHeader } from '../components/ScreenHeader';
import { warmupSections } from '../data/workout';
import { RootStackParamList } from '../navigation/types';
import { useLanguage } from '../context/LanguageContext';
import { colors, fonts, spacing } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'WarmUp'>;

export function WarmUpScreen({ navigation }: Props) {
  const { language, isRTL, t } = useLanguage();

  return (
    <GradientBackground>
      <ScreenHeader title={t('Warm-Up', 'الإحماء')} subtitle={t('Prepare without wasting working-set energy', 'جهز جسمك بدون استهلاك طاقة مجموعة العمل')} navigation={navigation} showBack />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {warmupSections.map((section, index) => (
          <GlassCard key={section.titleEn} strong={index === 0}>
            <View style={[styles.card, isRTL && styles.rtl]}>
              <View style={[styles.titleRow, isRTL && styles.rowRtl]}>
                <View style={styles.icon}>
                  <Activity size={22} color={colors.cyan} />
                </View>
                <Text style={[styles.title, isRTL && styles.textRtl]}>{language === 'ar' ? section.titleAr : section.titleEn}</Text>
              </View>
              {(language === 'ar' ? section.itemsAr : section.itemsEn).map((item) => (
                <View key={item} style={[styles.item, isRTL && styles.rowRtl]}>
                  <CircleDot size={16} color={colors.cyan} />
                  <Text style={[styles.itemText, isRTL && styles.textRtl]}>{item}</Text>
                </View>
              ))}
            </View>
          </GlassCard>
        ))}
        <PrimaryButton onPress={() => navigation.navigate('WorkoutDay')}>{t('Start Workout', 'ابدأ التمرين')}</PrimaryButton>
      </ScrollView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xxxl,
    gap: spacing.lg,
  },
  card: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  rtl: {
    direction: 'rtl',
  },
  rowRtl: {
    flexDirection: 'row-reverse',
  },
  textRtl: {
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  icon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accentSoft,
  },
  title: {
    flex: 1,
    color: colors.text,
    fontFamily: fonts.display,
    fontSize: 22,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  itemText: {
    flex: 1,
    color: colors.secondaryText,
    fontSize: 16,
    lineHeight: 24,
  },
});
