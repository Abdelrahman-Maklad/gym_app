import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, View, useWindowDimensions } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { CheckCircle2 } from 'lucide-react-native';
import { GradientBackground } from '../components/GradientBackground';
import { GlassCard } from '../components/GlassCard';
import { PrimaryButton, SecondaryButton } from '../components/Buttons';
import { ScreenHeader } from '../components/ScreenHeader';
import { LoggingType, LoggingTypeSelector } from '../components/LoggingTypeSelector';
import { RootStackParamList } from '../navigation/types';
import { useLanguage } from '../context/LanguageContext';
import { colors, fonts, spacing } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Logger'>;

type SavedSet = {
  id: number;
  exercise: string;
  type: LoggingType;
  value: string;
  reps: string;
};

export function LoggerScreen({ route, navigation }: Props) {
  const { exercise } = route.params;
  const { width } = useWindowDimensions();
  const { isRTL, t } = useLanguage();
  const compact = width < 390;
  const options = [exercise.name, ...exercise.alternatives.map((alternative) => alternative.name)];
  const [selectedExercise, setSelectedExercise] = useState(exercise.name);
  const [loggingType, setLoggingType] = useState<LoggingType>('traditional');
  const [value, setValue] = useState('');
  const [reps, setReps] = useState('');
  const [sets, setSets] = useState<SavedSet[]>([]);

  const saveSet = () => {
    if (!value.trim() || !reps.trim()) {
      return;
    }
    setSets((current) => [
      { id: Date.now(), exercise: selectedExercise, type: loggingType, value: value.trim(), reps: reps.trim() },
      ...current,
    ]);
    setValue('');
    setReps('');
  };

  return (
    <GradientBackground>
      <ScreenHeader title={t('Exercise Logger', 'تسجيل التمرين')} subtitle={exercise.name} navigation={navigation} showBack />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.keyboard}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          <GlassCard strong>
            <View style={[styles.card, isRTL && styles.rtl]}>
              <Text style={[styles.label, isRTL && styles.textRtl]}>{t('Original exercise', 'التمرين الأساسي')}</Text>
              <Text style={[styles.exerciseName, isRTL && styles.textRtl]}>{exercise.name}</Text>

              <Text style={[styles.label, isRTL && styles.textRtl]}>{t('Selected exercise', 'التمرين المختار')}</Text>
              <View style={[styles.optionWrap, isRTL && styles.rowRtl]}>
                {options.map((option) => (
                  <SecondaryButton key={option} onPress={() => setSelectedExercise(option)} style={[styles.option, selectedExercise === option && styles.optionActive]}>
                    {option}
                  </SecondaryButton>
                ))}
              </View>

              <Text style={[styles.label, isRTL && styles.textRtl]}>{t('Logging type', 'نوع التسجيل')}</Text>
              <LoggingTypeSelector value={loggingType} onChange={setLoggingType} />

              <View style={[styles.inputs, compact && styles.inputsCompact, isRTL && !compact && styles.rowRtl]}>
                <View style={styles.inputGroup}>
                  <Text style={[styles.inputLabel, isRTL && styles.textRtl]}>{t('Weight / value', 'الوزن / القيمة')}</Text>
                   <TextInput
                     accessibilityLabel={t('Weight or value input', 'حقل الوزن أو القيمة')}
                     value={value}
                     onChangeText={setValue}
                     keyboardType="decimal-pad"
                    placeholder={t('80', '٨٠')}
                    placeholderTextColor={colors.mutedText}
                    style={[styles.input, isRTL && styles.textRtl]}
                  />
                </View>
                <View style={styles.inputGroup}>
                  <Text style={[styles.inputLabel, isRTL && styles.textRtl]}>{t('Reps', 'عدات')}</Text>
                   <TextInput
                     accessibilityLabel={t('Repetitions input', 'حقل العدات')}
                     value={reps}
                     onChangeText={setReps}
                     keyboardType="number-pad"
                    placeholder={t('6', '٦')}
                    placeholderTextColor={colors.mutedText}
                    style={[styles.input, isRTL && styles.textRtl]}
                  />
                </View>
              </View>

               <PrimaryButton accessibilityLabel={t('Save the current set', 'احفظ المجموعة الحالية')} onPress={saveSet}>{t('Save Set', 'احفظ المجموعة')}</PrimaryButton>
            </View>
          </GlassCard>

          <View style={styles.savedBlock}>
            <Text style={[styles.savedTitle, isRTL && styles.textRtl]}>{t('Saved sets', 'المجموعات المحفوظة')}</Text>
            {sets.length === 0 ? (
              <GlassCard>
                <Text style={[styles.empty, isRTL && styles.textRtl]}>{t('Your saved sets will appear here during this session.', 'المجموعات التي تحفظها ستظهر هنا خلال هذه الجلسة.')}</Text>
              </GlassCard>
            ) : (
              sets.map((set, index) => (
                <GlassCard key={set.id}>
                  <View style={[styles.savedSet, isRTL && styles.rowRtl]}>
                    <CheckCircle2 size={22} color={colors.success} />
                    <View style={styles.savedText}>
                      <Text style={[styles.savedName, isRTL && styles.textRtl]}>{index + 1}. {set.exercise}</Text>
                      <Text style={[styles.savedMeta, isRTL && styles.textRtl]}>{set.value} x {set.reps}</Text>
                    </View>
                  </View>
                </GlassCard>
              ))
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  keyboard: {
    flex: 1,
  },
  scroll: {
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xxxl,
    gap: spacing.xl,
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
  label: {
    color: colors.mutedText,
    fontFamily: fonts.display,
    fontSize: 12,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  exerciseName: {
    color: colors.text,
    fontFamily: fonts.display,
    fontSize: 24,
    fontWeight: '900',
    textTransform: 'uppercase',
    marginTop: -8,
  },
  optionWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  option: {
    minHeight: 44,
  },
  optionActive: {
    backgroundColor: 'rgba(200,255,0,0.18)',
    borderColor: 'rgba(200,255,0,0.52)',
  },
  inputs: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  inputsCompact: {
    flexDirection: 'column',
  },
  inputGroup: {
    flex: 1,
    gap: spacing.sm,
  },
  inputLabel: {
    color: colors.secondaryText,
    fontSize: 13,
    fontWeight: '800',
  },
  input: {
    minHeight: 54,
    borderRadius: 2,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    backgroundColor: 'rgba(0,0,0,0.54)',
    color: colors.text,
    fontSize: 22,
    fontWeight: '900',
    paddingHorizontal: 18,
  },
  savedBlock: {
    gap: spacing.md,
  },
  savedTitle: {
    color: colors.text,
    fontFamily: fonts.display,
    fontSize: 20,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  empty: {
    color: colors.secondaryText,
    fontSize: 15,
    lineHeight: 22,
    padding: spacing.xl,
  },
  savedSet: {
    minHeight: 72,
    padding: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  savedText: {
    flex: 1,
  },
  savedName: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '800',
  },
  savedMeta: {
    color: colors.cyan,
    fontSize: 14,
    fontWeight: '800',
    marginTop: 3,
  },
});
