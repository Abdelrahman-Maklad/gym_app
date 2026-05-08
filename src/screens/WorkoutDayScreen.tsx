import { FlatList, StyleSheet, useWindowDimensions, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { GradientBackground } from '../components/GradientBackground';
import { ScreenHeader } from '../components/ScreenHeader';
import { ExerciseCard } from '../components/ExerciseCard';
import { SecondaryButton } from '../components/Buttons';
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
  const compact = height < 760;
  const cardWidth = Math.min(width - spacing.lg * 2, 372);
  const cardHeight = compact ? 590 : 640;
  const day = workoutDaysById[route.params.dayId] ?? workoutDaysById['full-body-1'];
  const title = language === 'ar' ? day.titleAr : day.titleEn;

  return (
    <GradientBackground>
      <ScreenHeader title={title} subtitle={t(`${day.exercises.length} exercises`, `${day.exercises.length} تمارين`)} navigation={navigation} showBack />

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
