import { FlatList, StyleSheet, useWindowDimensions, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Flame } from 'lucide-react-native';
import { GradientBackground } from '../components/GradientBackground';
import { ScreenHeader } from '../components/ScreenHeader';
import { ExerciseCard } from '../components/ExerciseCard';
import { CircleIconButton, SecondaryButton } from '../components/Buttons';
import { workoutDaysById } from '../data/workout';
import { RootStackParamList } from '../navigation/types';
import { useLanguage } from '../context/LanguageContext';
import { spacing } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'WorkoutDay'>;

const exerciseImages = [
  require('../../assets/card_image_2.jpg'),
  require('../../assets/card_image_3.jpg'),
  require('../../assets/card_image_4.jpg'),
];

export function WorkoutDayScreen({ route, navigation }: Props) {
  const { width, height } = useWindowDimensions();
  const { language, isRTL, t } = useLanguage();
  const cardWidth = Math.min(width - spacing.lg * 2, 372);
  const cardHeight = Math.max(460, height - 230);
  const day = workoutDaysById[route.params.dayId] ?? workoutDaysById['full-body-1'];
  const title = language === 'ar' ? day.titleAr : day.titleEn;
  const headerActions = <CircleIconButton icon={Flame} onPress={() => navigation.navigate('WarmUp')} label={t('Warm-Up', 'الإحماء')} />;

  return (
    <GradientBackground>
      <ScreenHeader title={title} subtitle={t(`${day.exercises.length} exercises`, `${day.exercises.length} تمارين`)} navigation={navigation} showBack rightAccessory={headerActions} />

      <View style={styles.compactToolbarWrap}>
        <CircleIconButton icon={Flame} onPress={() => navigation.navigate('WarmUp')} label={t('Warm-Up', 'Ø§Ù„Ø¥Ø­Ù…Ø§Ø¡')} />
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
          renderItem={({ item, index }) => <ExerciseCard exercise={item} image={exerciseImages[index % exerciseImages.length]} width={cardWidth} height={cardHeight} />}
        />
      </View>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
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
});

