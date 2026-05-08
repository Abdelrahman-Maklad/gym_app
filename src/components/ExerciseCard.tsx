import { useEffect, useMemo, useState } from 'react';
import { ImageBackground, ImageSourcePropType, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Check, Pause, Play, Timer, Weight } from 'lucide-react-native';
import { Exercise } from '../data/workout';
import { useLanguage } from '../context/LanguageContext';
import { colors, fonts, spacing } from '../theme';

type ExerciseCardProps = {
  exercise: Exercise;
  image: ImageSourcePropType;
  width: number;
  height: number;
};

type SavedSet = {
  id: number;
  weight: string;
  reps: string;
};

const REST_SECONDS = 5 * 60;

export function ExerciseCard({ exercise, image, width, height }: ExerciseCardProps) {
  const { isRTL, t } = useLanguage();
  const [remaining, setRemaining] = useState(REST_SECONDS);
  const [running, setRunning] = useState(false);
  const [weight, setWeight] = useState('');
  const [reps, setReps] = useState('');
  const [sets, setSets] = useState<SavedSet[]>([]);

  useEffect(() => {
    if (!running || remaining <= 0) return undefined;

    const interval = setInterval(() => {
      setRemaining((current) => Math.max(0, current - 1));
    }, 1000);

    return () => clearInterval(interval);
  }, [running, remaining]);

  const timerLabel = useMemo(() => {
    const minutes = Math.floor(remaining / 60).toString().padStart(2, '0');
    const seconds = (remaining % 60).toString().padStart(2, '0');
    return `${minutes}:${seconds}`;
  }, [remaining]);

  const latestSet = sets[0];

  const saveSet = () => {
    if (!weight.trim() || !reps.trim()) return;

    setSets((current) => [{ id: Date.now(), weight: weight.trim(), reps: reps.trim() }, ...current]);
    setWeight('');
    setReps('');
  };

  const toggleTimer = () => {
    if (remaining <= 0) {
      setRemaining(REST_SECONDS);
      setRunning(true);
      return;
    }

    setRunning((current) => !current);
  };

  return (
    <View style={[styles.shell, { width, height }]}>
      <ImageBackground source={image} resizeMode="cover" style={styles.cardImage} imageStyle={styles.cardImageRadius}>
        <View style={[styles.topLine, isRTL && styles.rowRtl]}>
          <View style={styles.topTitleBlock}>
            <Text style={[styles.topName, isRTL && styles.textRtl]} numberOfLines={2}>
              {exercise.name}
            </Text>
            <Text style={[styles.topSubtitle, isRTL && styles.textRtl]}>
              {t(`${exercise.workingSets} working set / ${exercise.reps} reps`, `${exercise.workingSets} مجموعة عمل / ${exercise.reps} عدات`)}
            </Text>
          </View>
          {latestSet ? (
            <View style={styles.savedBadge}>
              <Check size={14} color="#FFFFFF" />
            </View>
          ) : null}
        </View>
      </ImageBackground>

      <View style={[styles.bottomContent, isRTL && styles.rtl]}>
            <Text numberOfLines={2} style={[styles.note, isRTL && styles.textRtl]}>
              {exercise.notesAr}
            </Text>

            <View style={[styles.stats, isRTL && styles.rowRtl]}>
              <View style={styles.stat}>
                <Text style={styles.statValue}>{exercise.warmupSets}</Text>
                <Text style={styles.statLabel}>{t('Warm-up', 'إحماء')}</Text>
              </View>
              <View style={styles.stat}>
                <Text style={styles.statValue}>{exercise.rest}m</Text>
                <Text style={styles.statLabel}>{t('Rest', 'راحة')}</Text>
              </View>
              <View style={styles.stat}>
                <Text style={styles.statValue}>{sets.length}</Text>
                <Text style={styles.statLabel}>{t('Logs', 'سجلات')}</Text>
              </View>
            </View>

            <View style={styles.controls}>
              <View style={styles.logBox}>
                <View style={[styles.boxTitle, isRTL && styles.rowRtl]}>
                  <Weight size={15} color="#202020" />
                  <Text style={styles.boxLabel}>{t('Weight Log', 'تسجيل الوزن')}</Text>
                </View>
                <View style={[styles.inputs, isRTL && styles.rowRtl]}>
                  <TextInput
                    value={weight}
                    onChangeText={setWeight}
                    keyboardType="decimal-pad"
                    placeholder={t('kg', 'كجم')}
                    placeholderTextColor="rgba(0,0,0,0.38)"
                    style={[styles.input, isRTL && styles.textRtl]}
                  />
                  <TextInput
                    value={reps}
                    onChangeText={setReps}
                    keyboardType="number-pad"
                    placeholder={t('reps', 'عدات')}
                    placeholderTextColor="rgba(0,0,0,0.38)"
                    style={[styles.input, isRTL && styles.textRtl]}
                  />
                </View>
                <Pressable onPress={saveSet} style={styles.saveButton}>
                  <Text style={styles.saveText}>{t('Save Set', 'احفظ')}</Text>
                </Pressable>
              </View>

              <View style={styles.timerBox}>
                <View style={[styles.boxTitle, isRTL && styles.rowRtl]}>
                  <Timer size={15} color="#202020" />
                  <Text style={styles.boxLabel}>{t('Timer', 'المؤقت')}</Text>
                </View>
                <Text style={styles.timerText}>{timerLabel}</Text>
                <View style={[styles.controlActions, isRTL && styles.rowRtl]}>
                  <Pressable onPress={toggleTimer} style={styles.lightButton}>
                    {running ? <Pause size={15} color={colors.primaryInk} /> : <Play size={15} color={colors.primaryInk} />}
                    <Text style={styles.lightButtonText}>{running ? t('Pause', 'إيقاف') : t('Start', 'ابدأ')}</Text>
                  </Pressable>
                  <Pressable
                    onPress={() => {
                      setRunning(false);
                      setRemaining(REST_SECONDS);
                    }}
                    style={styles.darkButton}
                  >
                    <Text style={styles.darkButtonText}>{t('Reset', 'إعادة')}</Text>
                  </Pressable>
                </View>
              </View>
            </View>

            <View style={[styles.footer, isRTL && styles.rowRtl]}>
              <Text numberOfLines={1} style={[styles.alternatives, isRTL && styles.textRtl]}>
                {exercise.alternatives.join(' / ')}
              </Text>
              <Text style={styles.latest}>{latestSet ? `${latestSet.weight} x ${latestSet.reps}` : t('No logs', 'لا يوجد')}</Text>
            </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  shell: {
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: colors.surfaceStrong,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
    shadowColor: '#000',
    shadowOpacity: 0.42,
    shadowRadius: 22,
    shadowOffset: { width: 0, height: 16 },
    elevation: 12,
  },
  cardImage: {
    height: 230,
    backgroundColor: '#111',
  },
  cardImageRadius: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  topLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: spacing.md,
    padding: spacing.xl,
  },
  topTitleBlock: {
    flex: 1,
    minWidth: 0,
  },
  topName: {
    color: colors.text,
    fontFamily: fonts.display,
    fontSize: 28,
    lineHeight: 29,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  topSubtitle: {
    color: colors.secondaryText,
    fontSize: 13,
    marginTop: 4,
  },
  bottomContent: {
    flex: 1,
    borderRadius: 0,
    backgroundColor: '#F7F7F2',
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
  savedBadge: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#22C55E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  note: {
    color: 'rgba(0,0,0,0.64)',
    fontSize: 13,
    lineHeight: 18,
  },
  stats: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    color: '#202020',
    fontFamily: fonts.display,
    fontSize: 19,
    fontWeight: '900',
  },
  statLabel: {
    color: 'rgba(0,0,0,0.54)',
    fontSize: 11,
    marginTop: 1,
  },
  controls: {
    gap: spacing.sm,
  },
  timerBox: {
    minHeight: 88,
    borderRadius: 0,
    backgroundColor: '#FFFFFF',
    padding: spacing.md,
    justifyContent: 'space-between',
  },
  logBox: {
    minHeight: 100,
    borderRadius: 0,
    backgroundColor: '#FFFFFF',
    padding: spacing.md,
    justifyContent: 'space-between',
  },
  boxTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  boxLabel: {
    color: '#202020',
    fontFamily: fonts.display,
    fontSize: 12,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  timerText: {
    color: '#202020',
    fontFamily: fonts.display,
    fontSize: 27,
    fontWeight: '900',
  },
  controlActions: {
    flexDirection: 'row',
    gap: spacing.xs,
  },
  darkButton: {
    flex: 1,
    minHeight: 32,
    borderRadius: 16,
    backgroundColor: '#E8E8E3',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  darkButtonText: {
    color: '#202020',
    fontSize: 11,
    fontWeight: '900',
  },
  lightButton: {
    flex: 1,
    minHeight: 32,
    borderRadius: 16,
    backgroundColor: colors.text,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
  },
  lightButtonText: {
    color: colors.primaryInk,
    fontSize: 11,
    fontWeight: '900',
  },
  inputs: {
    flexDirection: 'row',
    gap: spacing.xs,
  },
  input: {
    flex: 1,
    minHeight: 34,
    borderRadius: 0,
    backgroundColor: '#EFEFEB',
    color: '#202020',
    paddingHorizontal: spacing.sm,
    fontSize: 12,
    fontWeight: '900',
  },
  saveButton: {
    minHeight: 34,
    borderRadius: 0,
    backgroundColor: colors.text,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveText: {
    color: colors.primaryInk,
    fontSize: 12,
    fontWeight: '900',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  alternatives: {
    flex: 1,
    color: 'rgba(0,0,0,0.54)',
    fontSize: 12,
  },
  latest: {
    color: '#202020',
    fontFamily: fonts.display,
    fontSize: 13,
    fontWeight: '900',
  },
});
