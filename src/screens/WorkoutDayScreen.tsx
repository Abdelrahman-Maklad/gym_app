import { useRef, useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Flame, Menu, X } from 'lucide-react-native';
import { GradientBackground } from '../components/GradientBackground';
import { ScreenHeader } from '../components/ScreenHeader';
import { ExerciseCard } from '../components/ExerciseCard';
import { CircleIconButton, SecondaryButton } from '../components/Buttons';
import { Exercise, workoutDaysById } from '../data/workout';
import { RootStackParamList } from '../navigation/types';
import { useLanguage } from '../context/LanguageContext';
import { useDayLogCounts } from '../context/WorkoutLogContext';
import { colors, fonts, spacing } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'WorkoutDay'>;

const exerciseImages = [
  require('../../assets/card_image_2.jpg'),
  require('../../assets/card_image_3.jpg'),
  require('../../assets/card_image_4.jpg'),
];

export function WorkoutDayScreen({ route, navigation }: Props) {
  const listRef = useRef<FlatList<Exercise>>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { width, height } = useWindowDimensions();
  const { language, isRTL, t } = useLanguage();
  const cardWidth = Math.min(width - spacing.lg * 2, 372);
  const cardHeight = Math.max(460, height - 230);
  const day = workoutDaysById[route.params.dayId] ?? workoutDaysById['full-body-1'];
  const title = language === 'ar' ? day.titleAr : day.titleEn;
  const logCounts = useDayLogCounts(day.id);
  const headerActions = (
    <View style={[styles.headerActions, isRTL && styles.rowRtl]}>
      <CircleIconButton icon={Menu} onPress={() => setDrawerOpen(true)} label={t('Exercise list', 'قائمة التمارين')} />
      <CircleIconButton icon={Flame} onPress={() => navigation.navigate('WarmUp')} label={t('Warm-Up', 'الإحماء')} />
    </View>
  );

  const jumpToExercise = (index: number) => {
    setDrawerOpen(false);
    listRef.current?.scrollToIndex({ index, animated: true, viewPosition: 0.5 });
  };

  return (
    <GradientBackground>
      <ScreenHeader title={title} subtitle={t(`${day.exercises.length} exercises`, `${day.exercises.length} تمارين`)} navigation={navigation} showBack rightAccessory={headerActions} />

      <View style={styles.compactToolbarWrap}>
        <CircleIconButton icon={Flame} onPress={() => navigation.navigate('WarmUp')} label={t('Warm-Up', 'الإحماء')} />
      </View>

      <View style={styles.toolbarWrap}>
        <View style={[styles.toolbar, isRTL && styles.rowRtl]}>
          <SecondaryButton onPress={() => navigation.navigate('WarmUp')} style={styles.toolbarButton}>
            {t('Warm-Up', 'الإحماء')}
          </SecondaryButton>
          <SecondaryButton onPress={() => navigation.navigate('Notes')} style={styles.toolbarButton}>
            {t('Notes', 'ملاحظات')}
          </SecondaryButton>
        </View>
      </View>

      <View style={styles.carouselWrap}>
        <FlatList
          ref={listRef}
          data={day.exercises}
          keyExtractor={(item) => item.id}
          horizontal
          inverted={isRTL}
          pagingEnabled
          snapToInterval={cardWidth + spacing.lg}
          decelerationRate="fast"
          showsHorizontalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.carouselContent}
          ItemSeparatorComponent={() => <View style={{ width: spacing.lg }} />}
          getItemLayout={(_, index) => ({ length: cardWidth + spacing.lg, offset: (cardWidth + spacing.lg) * index, index })}
          onScrollToIndexFailed={({ index }) => {
            setTimeout(() => listRef.current?.scrollToIndex({ index, animated: true, viewPosition: 0.5 }), 80);
          }}
          renderItem={({ item, index }) => <ExerciseCard dayId={day.id} exercise={item} image={exerciseImages[index % exerciseImages.length]} width={cardWidth} height={cardHeight} />}
        />
      </View>

      {drawerOpen ? (
        <View style={styles.drawerLayer} pointerEvents="box-none">
          <Pressable accessibilityRole="button" accessibilityLabel={t('Close exercise list', 'أغلق قائمة التمارين')} onPress={() => setDrawerOpen(false)} style={styles.drawerScrim} />
          <View style={[styles.drawer, isRTL ? styles.drawerRtl : styles.drawerLtr]}>
            <View style={[styles.drawerHeader, isRTL && styles.rowRtl]}>
              <View style={styles.drawerTitleBlock}>
                <Text style={[styles.drawerTitle, isRTL && styles.textRtl]}>{t('Exercises', 'تمارين')}</Text>
                <Text style={[styles.drawerMeta, isRTL && styles.textRtl]}>{title}</Text>
              </View>
              <CircleIconButton icon={X} onPress={() => setDrawerOpen(false)} label={t('Close exercise list', 'أغلق قائمة التمارين')} />
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.drawerList}>
              {day.exercises.map((exercise, index) => {
                const count = logCounts[exercise.id] ?? 0;

                return (
                  <Pressable key={exercise.id} accessibilityRole="button" onPress={() => jumpToExercise(index)} style={styles.drawerItem}>
                    <View style={[styles.drawerItemTop, isRTL && styles.rowRtl]}>
                      <Text style={styles.drawerIndex}>{index + 1}</Text>
                      <Text numberOfLines={2} style={[styles.drawerExerciseName, isRTL && styles.textRtl]}>
                        {exercise.name}
                      </Text>
                    </View>
                    <View style={[styles.drawerItemMeta, isRTL && styles.rowRtl]}>
                      <Text style={styles.drawerSmallText}>{t(`${exercise.workingSets} set / ${exercise.reps} reps`, `${exercise.workingSets} مجموعة / ${exercise.reps} عدات`)}</Text>
                      <Text style={styles.drawerSmallText}>{t(`${count} logs`, `${count} سجلات`)}</Text>
                    </View>
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>
        </View>
      ) : null}
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  headerActions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  toolbarWrap: {
    display: 'none',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
  },
  compactToolbarWrap: {
    display: 'none',
    position: 'absolute',
    top: spacing.md,
    right: 92,
    zIndex: 10,
  },
  toolbar: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  rowRtl: {
    flexDirection: 'row-reverse',
  },
  toolbarButton: {
    flex: 1,
  },
  textRtl: {
    textAlign: 'right',
    writingDirection: 'rtl',
  },
  carouselWrap: {
    flex: 1,
    justifyContent: 'center',
  },
  carouselContent: {
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
  },
  drawerLayer: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 20,
  },
  drawerScrim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.44)',
  },
  drawer: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: '82%',
    maxWidth: 340,
    backgroundColor: colors.backgroundElevated,
    borderColor: colors.surfaceBorder,
    paddingTop: spacing.xl,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
  drawerLtr: {
    left: 0,
    borderRightWidth: 1,
  },
  drawerRtl: {
    right: 0,
    borderLeftWidth: 1,
  },
  drawerHeader: {
    minHeight: 58,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  drawerTitleBlock: {
    flex: 1,
    minWidth: 0,
  },
  drawerTitle: {
    color: colors.text,
    fontFamily: fonts.display,
    fontSize: 28,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  drawerMeta: {
    color: colors.secondaryText,
    fontSize: 13,
    fontWeight: '800',
    marginTop: 2,
  },
  drawerList: {
    gap: spacing.sm,
    paddingBottom: spacing.xxxl,
  },
  drawerItem: {
    minHeight: 86,
    borderRadius: 8,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.surfaceBorder,
    padding: spacing.md,
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  drawerItemTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  drawerIndex: {
    width: 26,
    color: colors.primary,
    fontFamily: fonts.display,
    fontSize: 18,
    fontWeight: '900',
  },
  drawerExerciseName: {
    flex: 1,
    minWidth: 0,
    color: colors.text,
    fontFamily: fonts.display,
    fontSize: 18,
    lineHeight: 20,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  drawerItemMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  drawerSmallText: {
    color: colors.mutedText,
    fontSize: 12,
    fontWeight: '800',
  },
});
