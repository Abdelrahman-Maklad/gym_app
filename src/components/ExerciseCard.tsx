import { useEffect, useMemo, useState } from 'react';
import { ImageBackground, ImageSourcePropType, Linking, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { BlurView } from 'expo-blur';
import { Check, ExternalLink, Pause, Play, RotateCcw, Save, Timer, Weight } from 'lucide-react-native';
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
  const openLink = (url?: string) => {
    if (!url) return;
    void Linking.openURL(url);
  };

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

        {exercise.videoUrl ? (
          <Pressable
            onPress={() => openLink(exercise.videoUrl)}
            style={styles.imagePlayButton}
            accessibilityRole="link"
            accessibilityLabel={t('Play exercise video', 'Play exercise video')}
          >
            <Play size={24} color={colors.text} fill={colors.text} />
          </Pressable>
        ) : null}

        <BlurView intensity={78} tint="dark" style={[styles.bottomContent, isRTL && styles.rtl]}>
            <Text numberOfLines={2} style={[styles.note, isRTL && styles.textRtl]}>
              {exercise.notesAr}
            </Text>

            <View style={[styles.linkRow, isRTL && styles.rowRtl]}>
              {exercise.videoUrl ? (
                <Pressable
                  onPress={() => openLink(exercise.videoUrl)}
                  style={styles.videoButton}
                  accessibilityRole="link"
                  accessibilityLabel={t('Play exercise video', 'شغل فيديو التمرين')}
                >
                  <Play size={18} color={colors.text} fill={colors.text} />
                </Pressable>
              ) : null}
              {exercise.alternatives.map((alternative) => (
                <Pressable key={alternative.name} onPress={() => openLink(alternative.videoUrl)} style={[styles.altVideoButton, isRTL && styles.rowRtl]} accessibilityRole="link">
                  <ExternalLink size={14} color={colors.text} />
                  <Text numberOfLines={1} style={styles.altVideoButtonText}>
                    {alternative.name}
                  </Text>
                </Pressable>
              ))}
            </View>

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
              <View style={[styles.logBox, isRTL && styles.rowRtl]}>
                <View style={[styles.boxTitle, isRTL && styles.rowRtl]}>
                  <Weight size={15} color={colors.text} />
                  <Text style={styles.boxLabel}>{t('Weight Log', 'تسجيل الوزن')}</Text>
                </View>
                <View style={[styles.inputs, isRTL && styles.rowRtl]}>
                  <Weight size={18} color={colors.text} />
                  <TextInput
                    value={weight}
                    onChangeText={setWeight}
                    keyboardType="decimal-pad"
                    placeholder={t('kg', 'كجم')}
                    placeholderTextColor="rgba(255,255,255,0.48)"
                    style={[styles.input, isRTL && styles.textRtl]}
                  />
                  <TextInput
                    value={reps}
                    onChangeText={setReps}
                    keyboardType="number-pad"
                    placeholder={t('reps', 'عدات')}
                    placeholderTextColor="rgba(255,255,255,0.48)"
                    style={[styles.input, isRTL && styles.textRtl]}
                  />
                </View>
                <Pressable onPress={saveSet} style={styles.saveButton}>
                  <Save size={16} color={colors.text} />
                  <Text style={styles.saveText}>{t('Save Set', 'احفظ')}</Text>
                </Pressable>
              </View>

              <View style={styles.timerBox}>
                <View style={[styles.boxTitle, isRTL && styles.rowRtl]}>
                  <Timer size={15} color={colors.text} />
                  <Text style={styles.boxLabel}>{t('Timer', 'المؤقت')}</Text>
                </View>
                <View style={[styles.timerControlRow, isRTL && styles.rowRtl]}>
                  <Timer size={18} color={colors.text} />
                  <Text style={styles.timerText}>{timerLabel}</Text>
                  <View style={[styles.controlActions, isRTL && styles.rowRtl]}>
                    <Pressable onPress={toggleTimer} style={styles.lightButton}>
                    {running ? <Pause size={16} color={colors.text} /> : <Play size={16} color={colors.text} fill={colors.text} />}
                    <Text style={styles.lightButtonText}>{running ? t('Pause', 'إيقاف') : t('Start', 'ابدأ')}</Text>
                    </Pressable>
                    <Pressable
                    onPress={() => {
                      setRunning(false);
                      setRemaining(REST_SECONDS);
                    }}
                    style={styles.darkButton}
                  >
                    <RotateCcw size={16} color={colors.text} />
                    </Pressable>
                  </View>
                </View>
              </View>
            </View>

            <View style={[styles.footer, isRTL && styles.rowRtl]}>
              <Text numberOfLines={1} style={[styles.alternatives, isRTL && styles.textRtl]}>
                {exercise.alternatives.map((alternative) => alternative.name).join(' / ') || t('No listed alternatives', 'لا يوجد بدائل محددة')}
              </Text>
              <View style={[styles.logHistory, isRTL && styles.rowRtl]}>
                {sets.length === 0 ? (
                  <Text style={styles.latest}>{t('No logs', 'لا يوجد')}</Text>
                ) : (
                  sets.map((set, index) => (
                    <Text key={set.id} numberOfLines={1} style={styles.logEntry}>
                      {index + 1}. {set.weight} x {set.reps}
                    </Text>
                  ))
                )}
              </View>
            </View>
        </BlurView>
      </ImageBackground>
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
    flex: 1,
    justifyContent: 'space-between',
    backgroundColor: '#111',
  },
  cardImageRadius: {
    borderRadius: 24,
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
    minHeight: 410,
    borderRadius: 0,
    backgroundColor: 'rgba(0,0,0,0.24)',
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
  imagePlayButton: {
    position: 'absolute',
    top: 118,
    alignSelf: 'center',
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.28)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  note: {
    color: 'rgba(255,255,255,0.78)',
    fontSize: 13,
    lineHeight: 18,
  },
  linkRow: {
    minHeight: 34,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  videoButton: {
    display: 'none',
    width: 42,
    minHeight: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(255,255,255,0.14)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.28)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  altVideoButton: {
    flexGrow: 1,
    flexBasis: '48%',
    minHeight: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(255,255,255,0.10)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
  },
  altVideoButtonText: {
    flexShrink: 1,
    color: colors.text,
    fontSize: 11,
    fontWeight: '900',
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
    color: colors.text,
    fontFamily: fonts.display,
    fontSize: 19,
    fontWeight: '900',
  },
  statLabel: {
    color: 'rgba(255,255,255,0.62)',
    fontSize: 11,
    marginTop: 1,
  },
  controls: {
    gap: spacing.sm,
  },
  timerBox: {
    minHeight: 40,
    justifyContent: 'center',
  },
  logBox: {
    minHeight: 40,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  boxTitle: {
    display: 'none',
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  boxLabel: {
    color: colors.text,
    fontFamily: fonts.display,
    fontSize: 12,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  timerText: {
    color: colors.text,
    fontFamily: fonts.display,
    fontSize: 27,
    fontWeight: '900',
  },
  timerControlRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: spacing.md,
  },
  controlActions: {
    flexDirection: 'row',
    marginLeft: 'auto',
    gap: spacing.xs,
  },
  darkButton: {
    width: 34,
    height: 34,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.10)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  darkButtonText: {
    color: colors.text,
    fontSize: 11,
    fontWeight: '900',
  },
  lightButton: {
    width: 34,
    height: 34,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.28)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
  },
  lightButtonText: {
    display: 'none',
    color: colors.text,
    fontSize: 11,
    fontWeight: '900',
  },
  inputs: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  input: {
    flex: 1,
    minHeight: 34,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.16)',
    color: colors.text,
    paddingHorizontal: spacing.sm,
    fontSize: 12,
    fontWeight: '900',
  },
  saveButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveText: {
    display: 'none',
    color: colors.text,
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
    color: 'rgba(255,255,255,0.62)',
    fontSize: 12,
  },
  logHistory: {
    maxWidth: 132,
    maxHeight: 44,
    flexShrink: 0,
    alignItems: 'flex-end',
    gap: 2,
    overflow: 'hidden',
  },
  logEntry: {
    color: colors.text,
    fontFamily: fonts.display,
    fontSize: 12,
    fontWeight: '900',
  },
  latest: {
    color: colors.text,
    fontFamily: fonts.display,
    fontSize: 13,
    fontWeight: '900',
  },
});
