import { FlatList, ImageBackground, Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ArrowRight, Dumbbell, Moon } from 'lucide-react-native';
import { GradientBackground } from '../components/GradientBackground';
import { ScreenHeader } from '../components/ScreenHeader';
import { schedule } from '../data/workout';
import { RootStackParamList } from '../navigation/types';
import { useLanguage } from '../context/LanguageContext';
import { colors, fonts, spacing } from '../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'Schedule'>;

const restImage = require('../../assets/card_image.jpg');
const workoutImages = [
  require('../../assets/card_image_2.jpg'),
  require('../../assets/card_image_3.jpg'),
  require('../../assets/card_image_4.jpg'),
];

export function ScheduleScreen({ navigation }: Props) {
  const { width, height } = useWindowDimensions();
  const { language, isRTL, t } = useLanguage();
  const compact = width < 390;
  const cardWidth = Math.min(width - spacing.lg * 2, 360);
  const availableCardHeight = height - 190;
  const cardHeight = Math.max(420, Math.min(availableCardHeight, compact ? 500 : 560));
  let workoutImageIndex = -1;

  const cards = schedule.map((day) => {
    if (day.type === 'workout') {
      workoutImageIndex += 1;
    }

    return {
      ...day,
      image: day.type === 'workout' ? workoutImages[workoutImageIndex] : restImage,
    };
  });

  return (
    <GradientBackground>
      <ScreenHeader title={t('Weekly Schedule', 'جدول الأسبوع')} subtitle={t('Swipe through the training week', 'اسحب للتنقل بين أيام الأسبوع')} navigation={navigation} showBack />

      <View style={styles.carouselWrap}>
        <FlatList
          data={cards}
          keyExtractor={(item) => item.id}
          horizontal
          inverted={isRTL}
          removeClippedSubviews
          initialNumToRender={2}
          maxToRenderPerBatch={3}
          windowSize={3}
          pagingEnabled
          snapToInterval={cardWidth + spacing.lg}
          decelerationRate="fast"
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.carouselContent}
          ItemSeparatorComponent={() => <View style={{ width: spacing.lg }} />}
          getItemLayout={(_, index) => ({ length: cardWidth + spacing.lg, offset: (cardWidth + spacing.lg) * index, index })}
          renderItem={({ item }) => {
            const workout = item.type === 'workout';
            const title = language === 'ar' ? item.titleAr : item.titleEn;
            const Icon = workout ? Dumbbell : Moon;

             return (
                <Pressable
                  accessibilityRole={workout ? 'button' : undefined}
                 accessibilityLabel={
                   workout
                     ? t(`Open ${title}`, `افتح ${title}`)
                     : t(`${title}. Recovery day.`, `${title}. يوم استشفاء.`)
                 }
                 accessibilityHint={
                   workout
                     ? t('Shows the workout details for this day', 'يعرض تفاصيل التمرين لهذا اليوم')
                     : undefined
                 }
                 accessibilityState={{ disabled: !workout }}
                 disabled={!workout}
                 onPress={() => {
                   if (workout) navigation.navigate('WorkoutDay');
                 }}
                  style={[styles.cardShell, { width: cardWidth, height: cardHeight }]}
                >
                <ImageBackground source={item.image} resizeMode="cover" style={styles.cardImageWrap} imageStyle={styles.cardImage}>
                  <LinearGradient colors={['rgba(0,0,0,0.04)', 'rgba(0,0,0,0.28)', 'rgba(0,0,0,0.92)']} locations={[0, 0.42, 1]} style={StyleSheet.absoluteFill} />
                  <View style={[styles.cardChrome, compact && styles.cardChromeCompact, isRTL && styles.rtl]}>
                    <View style={[styles.topLine, isRTL && styles.rowRtl]}>
                      <View style={[styles.dayBadge, isRTL && styles.rowRtl]}>
                        <Icon size={16} color={workout ? colors.primary : colors.text} />
                        <Text style={styles.dayBadgeText}>{t(`Day ${item.index}`, `اليوم ${item.index}`)}</Text>
                      </View>
                      <Text style={styles.typeText}>{workout ? t('Training', 'تمرين') : t('Recovery', 'استشفاء')}</Text>
                    </View>

                    <View style={styles.bottomContent}>
                      <Text style={[styles.title, compact && styles.titleCompact, isRTL && styles.textRtl]}>{title}</Text>
                      <Text style={[styles.description, isRTL && styles.textRtl]}>
                        {workout
                          ? t('Follow the plan, log the top set, then move on without delay.', 'اتبع الخطة، سجل مجموعة العمل، ثم تحرك بدون تأخير.')
                          : t('Use the day to recover, sleep well, and come back ready.', 'استخدم اليوم للاستشفاء، نم جيداً، وارجع جاهزاً.')}
                      </Text>

                      <View style={[styles.metrics, compact && styles.metricsCompact, isRTL && styles.rowRtl]}>
                        <View style={styles.metricTextOnly}>
                          <Text style={styles.metricValue}>{workout ? '3' : '0'}</Text>
                          <Text style={styles.metricLabel}>{t('Exercises', 'تمارين')}</Text>
                        </View>
                      </View>

                      <View style={[styles.actions, isRTL && styles.rowRtl]}>
                        <View accessible={false} style={[styles.mainAction, !workout && styles.mainActionRecovery]}>
                          <Text style={styles.mainActionText}>{workout ? t('Start Day', 'ابدأ اليوم') : t('Rest Day', 'يوم راحة')}</Text>
                          {workout ? <ArrowRight size={20} color={colors.primaryInk} /> : null}
                        </View>
                      </View>
                    </View>
                  </View>
                </ImageBackground>
                </Pressable>
              );
          }}
        />
      </View>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  carouselWrap: {
    flex: 1,
    justifyContent: 'center',
  },
  carouselContent: {
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
  },
  cardShell: {
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
    overflow: 'hidden',
    backgroundColor: colors.surfaceStrong,
  },
  cardImageWrap: {
    flex: 1,
  },
  cardImage: {
    borderRadius: 24,
  },
  cardChrome: {
    flex: 1,
    padding: spacing.xl,
    paddingBottom: spacing.xl,
    justifyContent: 'space-between',
  },
  cardChromeCompact: {
    padding: spacing.lg,
    paddingBottom: spacing.xl,
  },
  rtl: {
    direction: 'rtl',
  },
  rowRtl: {
    flexDirection: 'row-reverse',
  },
  topLine: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dayBadge: {
    minHeight: 36,
    borderRadius: 17,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  dayBadgeText: {
    color: colors.text,
    fontFamily: fonts.display,
    fontSize: 12,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  typeText: {
    color: colors.text,
    fontFamily: fonts.display,
    fontSize: 11,
    fontWeight: '900',
    textTransform: 'uppercase',
    opacity: 0.8,
  },
  bottomContent: {
    gap: spacing.md,
    paddingBottom: spacing.sm,
  },
  title: {
    color: colors.text,
    fontFamily: fonts.display,
    fontSize: 34,
    lineHeight: 35,
    fontWeight: '900',
    textTransform: 'uppercase',
    letterSpacing: 0,
  },
  titleCompact: {
    fontSize: 30,
    lineHeight: 31,
  },
  description: {
    color: colors.secondaryText,
    fontSize: 15,
    lineHeight: 21,
    maxWidth: 290,
  },
  textRtl: {
    textAlign: 'right',
    writingDirection: 'rtl',
    alignSelf: 'flex-end',
  },
  metrics: {
    minHeight: 42,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xl,
  },
  metricsCompact: {
    minHeight: 38,
  },
  metricTextOnly: {
    flex: 1,
    alignItems: 'flex-start',
  },
  metricValue: {
    color: colors.text,
    fontFamily: fonts.display,
    fontSize: 21,
    fontWeight: '900',
  },
  metricLabel: {
    color: colors.secondaryText,
    fontSize: 13,
    marginTop: 2,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  mainAction: {
    flex: 1,
    minHeight: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: spacing.sm,
    backgroundColor: colors.text,
    paddingHorizontal: spacing.lg,
  },
  mainActionRecovery: {
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  mainActionText: {
    color: colors.primaryInk,
    fontSize: 17,
    fontWeight: '900',
  },
});
