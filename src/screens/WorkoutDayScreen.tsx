import { FlatList, StyleSheet, useWindowDimensions, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { GradientBackground } from '../components/GradientBackground';
import { ScreenHeader } from '../components/ScreenHeader';
import { ExerciseCard } from '../components/ExerciseCard';
import { SecondaryButton } from '../components/Buttons';
import { fullBodyOne } from '../data/workout';
import { RootStackParamList } from '../navigation/types';
import { useLanguage } from '../context/LanguageContext';
import { spacing } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'WorkoutDay'>;

const exerciseImages = [
  require('../../assets/card_image_2.jpg'),
  require('../../assets/card_image_3.jpg'),
  require('../../assets/card_image_4.jpg'),
];

export function WorkoutDayScreen({ navigation }: Props) {
  const { width, height } = useWindowDimensions();
  const { isRTL, t } = useLanguage();
  const compact = height < 760;
  const cardWidth = Math.min(width - spacing.lg * 2, 372);
  const cardHeight = compact ? 570 : 620;

  return (
    <GradientBackground>
      <ScreenHeader title={t('Full Body #1', 'اليوم الأول')} subtitle={t('Swipe between exercises', 'اسحب بين التمارين')} navigation={navigation} showBack />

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
          data={fullBodyOne}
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
          renderItem={({ item, index }) => (
            <ExerciseCard exercise={item} image={exerciseImages[index % exerciseImages.length]} width={cardWidth} height={cardHeight} />
          )}
        />
      </View>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  toolbarWrap: {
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
  carouselWrap: {
    flex: 1,
    justifyContent: 'center',
  },
  carouselContent: {
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
  },
});
