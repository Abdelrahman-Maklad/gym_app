import { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, ImageBackground, ImageSourcePropType, Linking, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Check, ChevronDown, ChevronUp, Dumbbell, ExternalLink, Info, Menu, Pause, Play, RotateCcw, Save, Timer, Weight } from 'lucide-react-native';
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
  exerciseName: string;
  weight: string;
  weightType: string;
  weightUnit: string;
  reps: string;
};

const REST_SECONDS = 5 * 60;

const weightTypes = [
  { id: 'dumbbell', label: 'DB', unit: 'kg', step: 0.5, Icon: Dumbbell },
  { id: 'plate', label: 'Plate', unit: 'plates', step: 1, Icon: Menu },
  { id: 'weight', label: 'Weight', unit: 'kg', step: 0.5, Icon: Weight },
];

export function ExerciseCard({ exercise, image, width, height }: ExerciseCardProps) {
  const { isRTL, t } = useLanguage();
  const [remaining, setRemaining] = useState(REST_SECONDS);
  const [running, setRunning] = useState(false);
  const [weight, setWeight] = useState('');
  const [weightTypeIndex, setWeightTypeIndex] = useState(0);
  const [reps, setReps] = useState('');
  const [selectedExerciseName, setSelectedExerciseName] = useState(exercise.name);
  const [sets, setSets] = useState<SavedSet[]>([]);
  const [noteVisible, setNoteVisible] = useState(false);
  const [logsExpanded, setLogsExpanded] = useState(false);
  const weightIconTransition = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (!running) return undefined;

    const interval = setInterval(() => {
      setRemaining((current) => {
        if (current <= 1) {
          setRunning(false);
          return 0;
        }

        return current - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [running]);

  useEffect(() => {
    weightIconTransition.setValue(0);
    Animated.timing(weightIconTransition, {
      toValue: 1,
      duration: 170,
      useNativeDriver: true,
    }).start();
  }, [weightIconTransition, weightTypeIndex]);

  const timerLabel = useMemo(() => {
    const minutes = Math.floor(remaining / 60).toString().padStart(2, '0');
    const seconds = (remaining % 60).toString().padStart(2, '0');
    return `${minutes}:${seconds}`;
  }, [remaining]);

  const latestSet = sets[0];
  const weightType = weightTypes[weightTypeIndex];
  const WeightTypeIcon = weightType.Icon;
  const weightIconAnimatedStyle = {
    opacity: weightIconTransition,
    transform: [
      {
        scale: weightIconTransition.interpolate({
          inputRange: [0, 1],
          outputRange: [0.78, 1],
        }),
      },
      {
        translateY: weightIconTransition.interpolate({
          inputRange: [0, 1],
          outputRange: [4, 0],
        }),
      },
    ],
  };

  const formatWeightValue = (value: number) => (Number.isInteger(value) ? value.toString() : value.toFixed(1));

  const cycleWeightType = (direction: 1 | -1) => {
    setWeightTypeIndex((current) => (current + direction + weightTypes.length) % weightTypes.length);
  };

  const adjustWeight = (direction: 1 | -1) => {
    const current = Number.parseFloat(weight.replace(',', '.'));
    const base = Number.isFinite(current) ? current : 0;
    const next = Math.max(0, base + direction * weightType.step);
    setWeight(formatWeightValue(next));
  };

  const openLink = (url?: string) => {
    if (!url) return;
    void Linking.openURL(url);
  };

  const saveSet = () => {
    if (!weight.trim() || !reps.trim()) return;

    setSets((current) => [{ id: Date.now(), exerciseName: selectedExerciseName, weight: weight.trim(), weightType: weightType.label, weightUnit: weightType.unit, reps: reps.trim() }, ...current]);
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
        <View style={styles.topLine}>
          <View style={styles.topTitleBlock}>
            <Text style={styles.topName} numberOfLines={2}>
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

        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t('Show exercise note', 'Show exercise note')}
          onPress={() => setNoteVisible((current) => !current)}
          style={styles.noteIconButton}
        >
          <Info size={18} color={colors.text} />
        </Pressable>

        {noteVisible ? (
          <View style={styles.notePopover}>
            <View style={styles.notePopoverArrow} />
            <Text style={[styles.notePopoverText, isRTL && styles.textRtl]}>{t(exercise.notesEn, exercise.notesAr)}</Text>
          </View>
        ) : null}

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

        <View style={[styles.bottomContent, isRTL && styles.rtl]}>
            <View style={[styles.noteSection, isRTL && styles.rowRtl]}>
              <Pressable accessibilityRole="button" accessibilityLabel={t('Show exercise note', 'اعرض ملاحظة التمرين')} onPress={() => setNoteVisible((current) => !current)} style={styles.noteButton}>
                <Text style={styles.noteButtonText}>{t('Note', 'ملاحظة')}</Text>
              </Pressable>
              {noteVisible ? (
                <Text numberOfLines={2} style={[styles.note, isRTL && styles.textRtl]}>
                  {t(exercise.notesEn, exercise.notesAr)}
                </Text>
              ) : null}
            </View>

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
                <Pressable
                  key={alternative.name}
                  onPress={() => openLink(alternative.videoUrl)}
                  style={[styles.altVideoButton, isRTL && styles.rowRtl]}
                  accessibilityRole="link"
                  accessibilityLabel={t(`Open video for ${alternative.name}`, `افتح فيديو ${alternative.name}`)}
                >
                  <ExternalLink size={14} color={colors.text} />
                  <Text numberOfLines={1} style={styles.altVideoButtonText}>
                    {alternative.name}
                  </Text>
                </Pressable>
              ))}
            </View>

            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.exerciseSelectorScroll} contentContainerStyle={[styles.exerciseSelector, isRTL && styles.rowRtl]}>
              {[exercise.name, ...exercise.alternatives.map((alternative) => alternative.name)].map((name) => {
                const active = selectedExerciseName === name;

                return (
                  <Pressable key={name} accessibilityRole="button" accessibilityState={{ selected: active }} onPress={() => setSelectedExerciseName(name)} style={[styles.exerciseOption, active && styles.exerciseOptionActive]}>
                    <Text numberOfLines={1} style={[styles.exerciseOptionText, active && styles.exerciseOptionTextActive]}>
                      {name}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>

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
                  <View style={styles.weightTypeControl}>
                    <Pressable accessibilityRole="button" accessibilityLabel={t('Previous weight type', 'Previous weight type')} onPress={() => cycleWeightType(-1)} style={styles.weightTypeArrow}>
                      <ChevronUp size={12} color={colors.text} />
                    </Pressable>
                    <Animated.View style={[styles.weightTypeIcon, weightIconAnimatedStyle]}>
                      <WeightTypeIcon size={18} color={colors.text} />
                    </Animated.View>
                    <Pressable accessibilityRole="button" accessibilityLabel={t('Next weight type', 'Next weight type')} onPress={() => cycleWeightType(1)} style={styles.weightTypeArrow}>
                      <ChevronDown size={12} color={colors.text} />
                    </Pressable>
                  </View>
                  <TextInput
                    accessibilityLabel={t('Exercise weight input', 'حقل وزن التمرين')}
                    value={weight}
                    onChangeText={setWeight}
                    keyboardType="decimal-pad"
                    placeholder={weightType.unit}
                    placeholderTextColor={colors.mutedText}
                    style={[styles.input, isRTL && styles.textRtl]}
                  />
                  <View style={styles.weightStepper}>
                    <Pressable accessibilityRole="button" accessibilityLabel={t('Increase weight', 'Increase weight')} onPress={() => adjustWeight(1)} style={styles.weightStepButton}>
                      <ChevronUp size={12} color={colors.text} />
                    </Pressable>
                    <Pressable accessibilityRole="button" accessibilityLabel={t('Decrease weight', 'Decrease weight')} onPress={() => adjustWeight(-1)} style={styles.weightStepButton}>
                      <ChevronDown size={12} color={colors.text} />
                    </Pressable>
                  </View>
                  <TextInput
                    accessibilityLabel={t('Exercise repetitions input', 'حقل عدات التمرين')}
                    value={reps}
                    onChangeText={setReps}
                    keyboardType="number-pad"
                    placeholder={t('reps', 'عدات')}
                    placeholderTextColor={colors.mutedText}
                    style={[styles.input, isRTL && styles.textRtl]}
                  />
                </View>
                <Pressable accessibilityRole="button" accessibilityLabel={t('Save current set', 'احفظ المجموعة الحالية')} onPress={saveSet} style={styles.saveButton}>
                  <Save size={16} color={colors.text} />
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
                    <Pressable accessibilityRole="button" accessibilityLabel={running ? t('Pause exercise timer', 'أوقف مؤقت التمرين') : t('Start exercise timer', 'ابدأ مؤقت التمرين')} onPress={toggleTimer} style={styles.lightButton}>
                    {running ? <Pause size={16} color={colors.text} /> : <Play size={16} color={colors.text} fill={colors.text} />}
                    </Pressable>
                    <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={t('Reset exercise timer', 'أعد ضبط مؤقت التمرين')}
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

            <View style={styles.footer}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={logsExpanded ? t('Collapse weight logs', 'Collapse weight logs') : t('Expand weight logs', 'Expand weight logs')}
                onPress={() => {
                  if (sets.length > 1) setLogsExpanded((current) => !current);
                }}
                style={styles.logToggle}
              >
                {logsExpanded ? <ChevronUp size={16} color={colors.text} /> : <ChevronDown size={16} color={colors.text} />}
              </Pressable>
              <ScrollView style={[styles.logHistory, logsExpanded && styles.logHistoryExpanded]} contentContainerStyle={styles.logHistoryContent} nestedScrollEnabled showsVerticalScrollIndicator={logsExpanded}>
                {sets.length === 0 ? (
                  <Text style={styles.latest}>{t('No logs', 'لا يوجد')}</Text>
                ) : (
                  (logsExpanded ? sets : sets.slice(0, 1)).map((set, index) => (
                    <View key={set.id} style={[styles.logEntry, isRTL && styles.rowRtl]}>
                      <Text numberOfLines={1} style={styles.logValue}>
                        {logsExpanded ? index + 1 : sets.length}. {set.weight} {set.weightUnit} {set.weightType} x {set.reps}
                      </Text>
                      <Text numberOfLines={1} style={[styles.logExercise, isRTL && styles.textRtl]}>
                        {set.exerciseName}
                      </Text>
                    </View>
                  ))
                )}
              </ScrollView>
            </View>
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  shell: {
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: colors.surfaceStrong,
    shadowColor: colors.shadow,
    shadowOpacity: 0.42,
    shadowRadius: 22,
    shadowOffset: { width: 0, height: 16 },
    elevation: 12,
  },
  cardImage: {
    flex: 1,
    justifyContent: 'space-between',
    backgroundColor: colors.backgroundElevated,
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
    paddingRight: 72,
  },
  topTitleBlock: {
    flex: 1,
    minWidth: 0,
    alignItems: 'flex-start',
  },
  topName: {
    color: colors.text,
    fontFamily: fonts.display,
    fontSize: 28,
    lineHeight: 29,
    fontWeight: '900',
    textTransform: 'uppercase',
    textAlign: 'left',
    writingDirection: 'ltr',
  },
  topSubtitle: {
    alignSelf: 'flex-start',
    overflow: 'hidden',
    borderRadius: 14,
    backgroundColor: colors.overlaySoft,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    color: colors.text,
    fontSize: 13,
    fontWeight: '900',
    marginTop: 4,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    textAlign: 'left',
    writingDirection: 'ltr',
  },
  bottomContent: {
    borderRadius: 0,
    backgroundColor: colors.glassStrong,
    padding: spacing.lg,
    gap: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.surfaceBorder,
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
    backgroundColor: colors.successStrong,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imagePlayButton: {
    position: 'absolute',
    top: 118,
    alignSelf: 'center',
    width: 60,
    height: 60,
    borderRadius: 29,
    backgroundColor: colors.overlaySoft,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  noteIconButton: {
    position: 'absolute',
    top: spacing.xl,
    right: spacing.xl,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.overlaySoft,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 4,
  },
  notePopover: {
    position: 'absolute',
    top: 68,
    right: spacing.xl,
    width: 250,
    borderRadius: 14,
    backgroundColor: colors.text,
    padding: spacing.md,
    zIndex: 5,
  },
  notePopoverArrow: {
    position: 'absolute',
    top: -7,
    right: 14,
    width: 14,
    height: 14,
    borderRadius: 2,
    backgroundColor: colors.text,
    transform: [{ rotate: '45deg' }],
  },
  notePopoverText: {
    color: colors.primaryInk,
    fontSize: 13,
    lineHeight: 19,
    fontWeight: '800',
  },
  noteSection: {
    display: 'none',
    minHeight: 34,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  noteButton: {
    minHeight: 34,
    borderRadius: 17,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
  },
  noteButtonText: {
    color: colors.text,
    fontFamily: fonts.display,
    fontSize: 12,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  note: {
    flex: 1,
    color: colors.secondaryText,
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
    width: 44,
    minHeight: 44,
    borderRadius: 21,
    backgroundColor: colors.overlaySoft,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  altVideoButton: {
    flexGrow: 1,
    flexBasis: '48%',
    minHeight: 44,
    borderRadius: 21,
    backgroundColor: colors.overlaySoft,
    borderWidth: 1,
    borderColor: colors.surfaceBorder,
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
  exerciseSelector: {
    alignItems: 'center',
    gap: spacing.xs,
    paddingRight: spacing.xs,
  },
  exerciseSelectorScroll: {
    flexGrow: 0,
    height: 26,
    maxHeight: 26,
  },
  exerciseOption: {
    maxWidth: 132,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.surfaceMuted,
    borderWidth: 1,
    borderColor: colors.surfaceBorder,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.sm,
  },
  exerciseOptionActive: {
    backgroundColor: colors.text,
    borderColor: colors.text,
  },
  exerciseOptionText: {
    color: colors.text,
    fontSize: 10,
    fontWeight: '900',
  },
  exerciseOptionTextActive: {
    color: colors.primaryInk,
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
    color: colors.mutedText,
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
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.overlaySoft,
    borderWidth: 1,
    borderColor: colors.surfaceBorder,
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
    minWidth: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.surfaceMuted,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
  },
  inputs: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  weightTypeControl: {
    width: 40,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  weightTypeArrow: {
    width: 36,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  weightTypeIcon: {
    width: 36,
    height: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  weightStepper: {
    width: 22,
    height: 44,
    justifyContent: 'center',
    gap: 2,
  },
  weightStepButton: {
    width: 22,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    flex: 1,
    minHeight: 44,
    borderRadius: 22,
    backgroundColor: colors.surfaceMuted,
    borderWidth: 1,
    borderColor: colors.surfaceBorder,
    color: colors.text,
    paddingHorizontal: spacing.sm,
    fontSize: 12,
    fontWeight: '900',
  },
  saveButton: {
    minWidth: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    backgroundColor: colors.surfaceMuted,
    borderWidth: 1,
    borderColor: colors.surfaceBorder,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.xs,
  },
  logToggle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logHistory: {
    flex: 1,
    alignSelf: 'stretch',
    maxHeight: 28,
  },
  logHistoryExpanded: {
    maxHeight: 92,
  },
  logHistoryContent: {
    alignItems: 'stretch',
    gap: 2,
  },
  logEntry: {
    minHeight: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
    paddingHorizontal: spacing.sm,
    width: '100%',
  },
  logValue: {
    color: colors.text,
    fontFamily: fonts.display,
    fontSize: 13,
    fontWeight: '900',
    textAlign: 'left',
  },
  logExercise: {
    flex: 1,
    color: colors.text,
    fontFamily: fonts.display,
    fontSize: 13,
    fontWeight: '900',
    textAlign: 'right',
  },
  latest: {
    color: colors.text,
    fontFamily: fonts.display,
    fontSize: 13,
    fontWeight: '900',
  },
});
