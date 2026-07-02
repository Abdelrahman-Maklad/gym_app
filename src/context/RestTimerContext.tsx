import { createContext, PropsWithChildren, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';

export const REST_SECONDS = 5 * 60;

type TimerState = {
  durationSeconds: number;
  startedAt: number | null;
  pausedRemainingSeconds: number;
  running: boolean;
  exerciseId?: string;
};

type RestTimerContextValue = {
  remaining: number;
  durationSeconds: number;
  running: boolean;
  completed: boolean;
  exerciseId?: string;
  start: (exerciseId?: string, durationSeconds?: number) => void;
  toggle: (exerciseId?: string) => void;
  pause: () => void;
  reset: () => void;
  finish: () => void;
};

const initialState: TimerState = {
  durationSeconds: REST_SECONDS,
  startedAt: null,
  pausedRemainingSeconds: REST_SECONDS,
  running: false,
};

const RestTimerContext = createContext<RestTimerContextValue | undefined>(undefined);

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

const getRemainingSeconds = (state: TimerState, now = Date.now()) => {
  if (!state.running || !state.startedAt) {
    return Math.max(0, state.pausedRemainingSeconds);
  }

  const elapsed = Math.floor((now - state.startedAt) / 1000);
  return Math.max(0, state.pausedRemainingSeconds - elapsed);
};

async function ensureNotificationPermission() {
  const current = await Notifications.getPermissionsAsync();
  if (current.granted) return true;

  const requested = await Notifications.requestPermissionsAsync();
  return requested.granted;
}

async function prepareAndroidChannel() {
  if (Platform.OS !== 'android') return;

  await Notifications.setNotificationChannelAsync('rest-timer', {
    name: 'Rest timer',
    importance: Notifications.AndroidImportance.HIGH,
    sound: 'default',
  });
}

export function RestTimerProvider({ children }: PropsWithChildren) {
  const [state, setState] = useState<TimerState>(initialState);
  const [tick, setTick] = useState(0);
  const notificationId = useRef<string | null>(null);

  const remaining = getRemainingSeconds(state);
  const completed = remaining <= 0;

  const cancelNotification = useCallback(async () => {
    if (!notificationId.current) return;

    try {
      await Notifications.cancelScheduledNotificationAsync(notificationId.current);
    } catch (error) {
      console.error('Failed to cancel rest timer notification', error);
    } finally {
      notificationId.current = null;
    }
  }, []);

  const scheduleNotification = useCallback(
    async (seconds: number) => {
      await cancelNotification();

      if (seconds <= 0) return;

      try {
        const permissionGranted = await ensureNotificationPermission();
        if (!permissionGranted) return;

        await prepareAndroidChannel();
        notificationId.current = await Notifications.scheduleNotificationAsync({
          content: {
            title: 'Rest complete',
            body: 'Start the next set when ready.',
            sound: 'default',
          },
          trigger: {
            type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
            seconds,
            channelId: 'rest-timer',
          },
        });
      } catch (error) {
        console.error('Failed to schedule rest timer notification', error);
      }
    },
    [cancelNotification],
  );

  const start = useCallback(
    (exerciseId?: string, durationSeconds = REST_SECONDS) => {
      const nextState: TimerState = {
        durationSeconds,
        startedAt: Date.now(),
        pausedRemainingSeconds: durationSeconds,
        running: true,
        exerciseId,
      };

      setState(nextState);
      void scheduleNotification(durationSeconds);
    },
    [scheduleNotification],
  );

  const pause = useCallback(() => {
    setState((current) => ({
      ...current,
      pausedRemainingSeconds: getRemainingSeconds(current),
      startedAt: null,
      running: false,
    }));
    void cancelNotification();
  }, [cancelNotification]);

  const reset = useCallback(() => {
    setState((current) => ({
      durationSeconds: current.durationSeconds,
      startedAt: null,
      pausedRemainingSeconds: current.durationSeconds,
      running: false,
      exerciseId: current.exerciseId,
    }));
    void cancelNotification();
  }, [cancelNotification]);

  const finish = useCallback(() => {
    setState((current) => ({
      ...current,
      startedAt: null,
      pausedRemainingSeconds: 0,
      running: false,
    }));
    void cancelNotification();
  }, [cancelNotification]);

  const toggle = useCallback(
    (exerciseId?: string) => {
      if (state.running) {
        pause();
        return;
      }

      const nextRemaining = state.pausedRemainingSeconds <= 0 ? state.durationSeconds : state.pausedRemainingSeconds;
      const nextState: TimerState = {
        ...state,
        startedAt: Date.now(),
        pausedRemainingSeconds: nextRemaining,
        running: true,
        exerciseId: exerciseId ?? state.exerciseId,
      };

      setState(nextState);
      void scheduleNotification(nextRemaining);
    },
    [pause, scheduleNotification, state],
  );

  useEffect(() => {
    if (!state.running) return undefined;

    const interval = setInterval(() => {
      setTick((current) => current + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [state.running]);

  useEffect(() => {
    if (state.running && completed) {
      setState((current) => ({
        ...current,
        startedAt: null,
        pausedRemainingSeconds: 0,
        running: false,
      }));
      notificationId.current = null;
    }
  }, [completed, state.running, tick]);

  const value = useMemo(
    () => ({
      remaining,
      durationSeconds: state.durationSeconds,
      running: state.running,
      completed,
      exerciseId: state.exerciseId,
      start,
      toggle,
      pause,
      reset,
      finish,
    }),
    [completed, finish, pause, remaining, reset, start, state.durationSeconds, state.exerciseId, state.running, toggle],
  );

  return <RestTimerContext.Provider value={value}>{children}</RestTimerContext.Provider>;
}

export function useRestTimer() {
  const context = useContext(RestTimerContext);
  if (!context) {
    throw new Error('useRestTimer must be used inside RestTimerProvider');
  }
  return context;
}
