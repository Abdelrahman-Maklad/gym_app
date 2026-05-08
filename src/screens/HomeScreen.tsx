import { ImageBackground, Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ArrowRight, ClipboardList } from 'lucide-react-native';
import { GradientBackground } from '../components/GradientBackground';
import { CircleIconButton } from '../components/Buttons';
import { LanguageToggle } from '../components/LanguageToggle';
import { RootStackParamList } from '../navigation/types';
import { useLanguage } from '../context/LanguageContext';
import { colors, fonts, spacing } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

const startScreenImage = require('../../assets/start_screen.jpg');

export function HomeScreen({ navigation }: Props) {
  const { width } = useWindowDimensions();
  const { isRTL, t } = useLanguage();
  const compact = width < 390;

  return (
    <GradientBackground>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={[styles.topBar, isRTL && styles.rowRtl]}>
          <View style={styles.topCopy}>
            <Text style={[styles.title, compact && styles.titleCompact, isRTL && styles.textRtl]}>{t('Today is built for focus.', 'اليوم مصمم للتركيز.')}</Text>
          </View>
          <LanguageToggle />
        </View>

        <View style={styles.heroShadow}>
          <ImageBackground source={startScreenImage} resizeMode="cover" style={[styles.heroCard, isRTL && styles.rtl]} imageStyle={styles.heroImage}>
            <LinearGradient colors={['rgba(0,0,0,0.04)', 'rgba(0,0,0,0.34)', 'rgba(0,0,0,0.94)']} locations={[0, 0.48, 1]} style={StyleSheet.absoluteFill} />
            <View style={[styles.heroTop, isRTL && styles.rowRtl]}>
              <View style={styles.heroCopy}>
                <Text style={[styles.programName, compact && styles.programNameCompact, isRTL && styles.textRtl]}>3 Days full body split</Text>
                <Text style={[styles.duration, isRTL && styles.textRtl]}>{t('12 week program', 'برنامج 12 أسبوع')}</Text>
              </View>
              <CircleIconButton icon={ClipboardList} onPress={() => navigation.navigate('Notes')} label={t('Open notes', 'افتح الملاحظات')} />
            </View>

            <View style={styles.heroBottom}>
              <Text style={[styles.description, isRTL && styles.textRtl]}>
                برنامج تدريبي 3 أيام فقط في الأسبوع… لأقصى زيادة في الكتلة العضلية بأقل وقت !
              </Text>

              <View style={[styles.statsRow, isRTL && styles.rowRtl]}>
                <View style={styles.statBlock}>
                  <Text style={styles.statValue}>3</Text>
                  <Text style={styles.statLabel}>{t('training days', 'أيام تدريب')}</Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.statBlock}>
                  <Text style={styles.statValue}>12</Text>
                  <Text style={styles.statLabel}>{t('training weeks', 'أسابيع تدريب')}</Text>
                </View>
              </View>

              <View style={[styles.heroActions, compact && styles.heroActionsCompact, isRTL && styles.rowRtl]}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={t('Start the workout program', 'ابدأ برنامج التمرين')}
                  onPress={() => navigation.navigate('Schedule')}
                  style={styles.heroMainAction}
                >
                  <Text style={styles.heroMainActionText}>{t('Start Program', 'ابدأ البرنامج')}</Text>
                  <ArrowRight size={20} color={colors.primaryInk} />
                </Pressable>
              </View>
            </View>
          </ImageBackground>
        </View>
      </ScrollView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  scroll: {
    padding: spacing.lg,
    paddingBottom: spacing.xxxl,
    gap: spacing.lg,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: spacing.lg,
  },
  topCopy: {
    flex: 1,
    minWidth: 0,
  },
  rowRtl: {
    flexDirection: 'row-reverse',
  },
  rtl: {
    direction: 'rtl',
  },
  textRtl: {
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  title: {
    maxWidth: 300,
    color: colors.text,
    fontFamily: fonts.display,
    fontSize: 42,
    lineHeight: 43,
    fontWeight: '900',
    marginTop: 8,
    letterSpacing: 0,
  },
  titleCompact: {
    fontSize: 36,
    lineHeight: 38,
    maxWidth: 248,
  },
  heroShadow: {
    marginTop: spacing.sm,
    minHeight: 540,
    borderRadius: 24,
    shadowColor: '#000',
    shadowOpacity: 0.48,
    shadowRadius: 26,
    shadowOffset: { width: 0, height: 18 },
    elevation: 12,
  },
  heroCard: {
    flex: 1,
    overflow: 'hidden',
    justifyContent: 'space-between',
    minHeight: 540,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
    padding: spacing.xl,
    backgroundColor: colors.surfaceStrong,
  },
  heroImage: {
    borderRadius: 24,
  },
  heroTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  heroCopy: {
    flex: 1,
    minWidth: 0,
  },
  heroBottom: {
    gap: spacing.xl,
  },
  programName: {
    color: colors.text,
    fontFamily: fonts.display,
    fontSize: 39,
    lineHeight: 40,
    fontWeight: '900',
    textTransform: 'uppercase',
    letterSpacing: 0,
  },
  programNameCompact: {
    fontSize: 34,
    lineHeight: 35,
  },
  duration: {
    color: colors.cyan,
    fontFamily: fonts.display,
    fontSize: 14,
    fontWeight: '900',
    marginTop: 6,
    textTransform: 'uppercase',
  },
  description: {
    color: colors.secondaryText,
    fontSize: 16,
    lineHeight: 25,
    maxWidth: 310,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.md,
    alignItems: 'center',
  },
  statBlock: {
    flex: 1,
    minHeight: 72,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  statValue: {
    color: colors.text,
    fontFamily: fonts.display,
    fontSize: 28,
    fontWeight: '900',
  },
  statLabel: {
    color: colors.mutedText,
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    textAlign: 'center',
  },
  statDivider: {
    width: 1,
    height: 42,
    backgroundColor: 'rgba(255,255,255,0.28)',
  },
  heroActions: {
    flexDirection: 'row',
  },
  heroActionsCompact: {
    gap: spacing.sm,
  },
  heroMainAction: {
    flex: 1,
    minHeight: 58,
    borderRadius: 29,
    backgroundColor: colors.text,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
  },
  heroMainActionText: {
    color: colors.primaryInk,
    fontSize: 17,
    fontWeight: '900',
  },
});
