import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AlertTriangle, CheckCircle2 } from 'lucide-react-native';
import { GradientBackground } from '../components/GradientBackground';
import { GlassCard } from '../components/GlassCard';
import { ScreenHeader } from '../components/ScreenHeader';
import { notes } from '../data/workout';
import { RootStackParamList } from '../navigation/types';
import { useLanguage } from '../context/LanguageContext';
import { colors, fonts, spacing } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Notes'>;

export function NotesScreen({ navigation }: Props) {
  const { language, isRTL, t } = useLanguage();
  const activeNotes = language === 'ar' ? notes.ar : notes.en;

  return (
    <GradientBackground>
      <ScreenHeader title={t('Important Notes', 'ملاحظات مهمة')} subtitle={t('Coach rules for the full 12 weeks', 'قواعد الكابتن طوال ١٢ أسبوع')} navigation={navigation} showBack />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <GlassCard strong>
          <View style={[styles.warning, isRTL && styles.rowRtl]}>
            <View style={styles.warningIcon}>
              <AlertTriangle size={22} color={colors.warning} />
            </View>
            <View style={styles.warningText}>
              <Text style={[styles.warningTitle, isRTL && styles.textRtl]}>{t('Follow the plan exactly', 'التزم بالخطة كما هي')}</Text>
              <Text style={[styles.warningBody, isRTL && styles.textRtl]}>
                {t('The program works by controlled progression, not by adding more work.', 'نجاح البرنامج يعتمد على تقدم محسوب، وليس على إضافة مجهود زائد.')}
              </Text>
            </View>
          </View>
        </GlassCard>

        <GlassCard style={styles.readingCard}>
          <View style={[styles.notesCard, isRTL && styles.rtl]}>
            {activeNotes.map((note) => (
              <View key={note} style={[styles.noteRow, isRTL && styles.rowRtl]}>
                <CheckCircle2 size={19} color={colors.cyan} />
                <Text style={[styles.noteText, isRTL && styles.textRtl]}>{note}</Text>
              </View>
            ))}
          </View>
        </GlassCard>
      </ScrollView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxxl,
    gap: spacing.lg,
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
  warning: {
    padding: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  warningIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(251,191,36,0.14)',
  },
  warningText: {
    flex: 1,
  },
  warningTitle: {
    color: colors.text,
    fontFamily: fonts.display,
    fontSize: 20,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  warningBody: {
    color: colors.secondaryText,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 6,
  },
  readingCard: {
    borderRadius: 10,
  },
  notesCard: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  noteRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  noteText: {
    flex: 1,
    color: colors.secondaryText,
    fontSize: 17,
    lineHeight: 27,
    fontWeight: '600',
  },
});
