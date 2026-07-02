import { createContext, PropsWithChildren, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  ExerciseLogCount,
  getWorkoutLogCountsForDay,
  getWorkoutLogsForExercise,
  initializeWorkoutLogDb,
  insertWorkoutLog,
  NewWorkoutLog,
  WorkoutLog,
} from '../storage/workoutLogDb';

type WorkoutLogContextValue = {
  ready: boolean;
  version: number;
  saveWorkoutLog: (log: NewWorkoutLog) => Promise<WorkoutLog>;
};

const WorkoutLogContext = createContext<WorkoutLogContextValue | undefined>(undefined);

export function WorkoutLogProvider({ children }: PropsWithChildren) {
  const [ready, setReady] = useState(false);
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let active = true;

    initializeWorkoutLogDb()
      .then(() => {
        if (active) setReady(true);
      })
      .catch((error) => {
        console.error('Failed to initialize workout log database', error);
      });

    return () => {
      active = false;
    };
  }, []);

  const saveWorkoutLog = useCallback(async (log: NewWorkoutLog) => {
    const saved = await insertWorkoutLog(log);
    setVersion((current) => current + 1);
    return saved;
  }, []);

  const value = useMemo(() => ({ ready, version, saveWorkoutLog }), [ready, saveWorkoutLog, version]);

  return <WorkoutLogContext.Provider value={value}>{children}</WorkoutLogContext.Provider>;
}

export function useWorkoutLogContext() {
  const context = useContext(WorkoutLogContext);
  if (!context) {
    throw new Error('useWorkoutLogContext must be used inside WorkoutLogProvider');
  }
  return context;
}

export function useExerciseLogs(dayId: string, exerciseId: string) {
  const { ready, version } = useWorkoutLogContext();
  const [logs, setLogs] = useState<WorkoutLog[]>([]);

  useEffect(() => {
    let active = true;

    if (!ready) {
      return undefined;
    }

    getWorkoutLogsForExercise(dayId, exerciseId)
      .then((rows) => {
        if (active) setLogs(rows);
      })
      .catch((error) => {
        console.error('Failed to load exercise logs', error);
      });

    return () => {
      active = false;
    };
  }, [dayId, exerciseId, ready, version]);

  return logs;
}

export function useDayLogCounts(dayId: string) {
  const { ready, version } = useWorkoutLogContext();
  const [counts, setCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    let active = true;

    if (!ready) {
      return undefined;
    }

    getWorkoutLogCountsForDay(dayId)
      .then((rows: ExerciseLogCount[]) => {
        if (!active) return;
        setCounts(
          rows.reduce<Record<string, number>>((current, row) => {
            current[row.exerciseId] = row.count;
            return current;
          }, {}),
        );
      })
      .catch((error) => {
        console.error('Failed to load day log counts', error);
      });

    return () => {
      active = false;
    };
  }, [dayId, ready, version]);

  return counts;
}
