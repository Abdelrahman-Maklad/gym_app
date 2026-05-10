import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { Check } from 'lucide-react-native';
import { colors } from '../theme';

type TimerCircleProps = {
  remaining: number;
  total: number;
  checkpoint: boolean;
  completed: boolean;
  labels: {
    restComplete: string;
    checkpointReached: string;
    restTimer: string;
  };
};

export function TimerCircle({ remaining, total, checkpoint, completed, labels }: TimerCircleProps) {
  const { width } = useWindowDimensions();
  const frameSize = Math.max(236, Math.min(width - 40, 300));
  const size = frameSize - 22;
  const stroke = Math.max(12, Math.round(size * 0.05));
  const radius = (size - stroke) / 2;
  const centerSize = Math.round(size * 0.73);
  const glowSize = Math.round(size * 0.82);
  const circumference = 2 * Math.PI * radius;
  const progress = Math.max(0, Math.min(1, (total - remaining) / total));
  const dashOffset = circumference * (1 - progress);
  const minutes = Math.floor(remaining / 60)
    .toString()
    .padStart(2, '0');
  const seconds = Math.floor(remaining % 60)
    .toString()
    .padStart(2, '0');

  return (
    <View style={[styles.root, { width: frameSize, height: frameSize }]}> 
      <View style={[styles.glow, { width: glowSize, height: glowSize, borderRadius: glowSize / 2 }]} />
      <Svg width={size} height={size} style={styles.svg}>
        <Circle cx={size / 2} cy={size / 2} r={radius} stroke={colors.surfaceBorder} strokeWidth={stroke} fill="transparent" />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={completed ? colors.success : colors.primary}
          strokeWidth={stroke}
          strokeLinecap="round"
          fill="transparent"
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={dashOffset}
          rotation="-90"
          origin={`${size / 2}, ${size / 2}`}
        />
      </Svg>
      <View style={[styles.center, { width: centerSize, height: centerSize, borderRadius: centerSize / 2 }]}>
        {checkpoint ? (
          <View style={[styles.check, completed && styles.done]}>
            <Check size={22} color={colors.text} />
          </View>
        ) : null}
        <Text adjustsFontSizeToFit minimumFontScale={0.72} numberOfLines={1} style={[styles.time, { fontSize: Math.round(size * 0.19) }]}>{minutes}:{seconds}</Text>
        <Text style={[styles.caption, { maxWidth: centerSize - 36 }]}>{completed ? labels.restComplete : checkpoint ? labels.checkpointReached : labels.restTimer}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  glow: {
    position: 'absolute',
    backgroundColor: colors.primary,
    opacity: 0.22,
  },
  svg: {
    position: 'absolute',
  },
  center: {
    borderWidth: 1,
    borderColor: colors.glassBorder,
    backgroundColor: colors.glass,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
  },
  check: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    marginBottom: 8,
  },
  done: {
    backgroundColor: colors.success,
  },
  time: {
    color: colors.text,
    fontSize: 52,
    fontWeight: '900',
    letterSpacing: 0,
  },
  caption: {
    color: colors.secondaryText,
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
  },
});
