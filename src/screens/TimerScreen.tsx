import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Pause, Play, SkipForward } from 'lucide-react-native';
import { GradientBackground } from '../components/GradientBackground';
import { GlassCard } from '../components/GlassCard';
import { CircleIconButton, PrimaryButton, SecondaryButton } from '../components/Buttons';
import { ScreenHeader } from '../components/ScreenHeader';
import { TimerCircle } from '../components/TimerCircle';
import { useRestTimer } from '../context/RestTimerContext';
import { RootStackParamList } from '../navigation/types';
import { useLanguage } from '../context/LanguageContext';
import { colors, fonts, spacing } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Timer'>;

const CHECKPOINT = 2 * 60;

export function TimerScreen({ navigation }: Props) {
  const { isRTL, t } = useLanguage();
  const { remaining, durationSeconds, running, completed, toggle, finish } = useRestTimer();
  const checkpoint = remaining <= CHECKPOINT;

  const status = useMemo(() => {
    if (completed) return t('Rest complete. Start the next set when ready.', 'انتهت الراحة. ابدأ المجموعة التالية عندما تكون جاهز.');
    if (checkpoint) return t('Three minutes passed. You are in the final checkpoint window.', 'مر ثلاث دقائق. أنت الآن في نافذة الفحص الأخيرة.');
    return t('Breathe, review form, and stay ready.', 'تنفس، راجع الأداء، وابق جاهز.');
  }, [checkpoint, completed, t]);

  return (
    <GradientBackground>
      <ScreenHeader title={t('Rest Timer', 'مؤقت الراحة')} subtitle={t('Five-minute coach rest window', 'نافذة راحة خمس دقائق')} navigation={navigation} showBack />
      <View style={styles.content}>
        <TimerCircle
          remaining={remaining}
          total={durationSeconds}
          checkpoint={checkpoint}
          completed={completed}
          labels={{
            restComplete: t('Rest complete', 'اكتملت الراحة'),
            checkpointReached: t('Checkpoint reached', 'تم الوصول لنقطة الفحص'),
            restTimer: t('Rest timer', 'مؤقت الراحة'),
          }}
        />
        <GlassCard strong style={styles.statusCard}>
          <View style={[styles.statusContent, isRTL && styles.rtl]}>
            <Text style={[styles.statusTitle, isRTL && styles.textRtl]}>{completed ? t('Completed', 'اكتمل') : checkpoint ? t('Checkpoint', 'نقطة فحص') : t('In progress', 'قيد التشغيل')}</Text>
            <Text style={[styles.statusBody, isRTL && styles.textRtl]}>{status}</Text>
          </View>
        </GlassCard>

        <View style={[styles.controls, isRTL && styles.rowRtl]}>
          <CircleIconButton
            icon={running ? Pause : Play}
            onPress={() => toggle()}
            active
            size={64}
            label={running ? t('Pause rest timer', 'إيقاف مؤقت الراحة') : t('Resume rest timer', 'استئناف مؤقت الراحة')}
          />
          <SecondaryButton accessibilityLabel={t('Skip the remaining rest time', 'تخط الوقت المتبقي للراحة')} onPress={finish} style={styles.finishButton}>
            <SkipForward size={18} color={colors.cyan} />
          </SecondaryButton>
        </View>

        <PrimaryButton accessibilityLabel={completed ? t('Finish workout and go back', 'إنهاء التمرين والرجوع') : t('Go back to workout', 'العودة إلى التمرين')} onPress={() => navigation.goBack()}>
          {completed ? t('Finish Workout', 'إنهاء التمرين') : t('Back to Workout', 'العودة للتمرين')}
        </PrimaryButton>
      </View>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxxl,
    justifyContent: 'center',
    gap: spacing.xl,
  },
  statusCard: {
    borderRadius: 10,
  },
  statusContent: {
    padding: spacing.lg,
    gap: spacing.sm,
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
  statusTitle: {
    color: colors.text,
    fontFamily: fonts.display,
    fontSize: 22,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  statusBody: {
    color: colors.secondaryText,
    fontSize: 15,
    lineHeight: 22,
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.lg,
  },
  finishButton: {
    width: 64,
    height: 64,
    paddingHorizontal: 0,
    borderRadius: 32,
  },
});
