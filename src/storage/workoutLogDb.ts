import * as SQLite from 'expo-sqlite';

export type WorkoutLog = {
  id: number;
  dayId: string;
  exerciseId: string;
  exerciseName: string;
  selectedExerciseName: string;
  weight: string;
  weightType: string;
  weightUnit: string;
  reps: string;
  createdAt: number;
};

export type NewWorkoutLog = Omit<WorkoutLog, 'id' | 'createdAt'>;

export type ExerciseLogCount = {
  exerciseId: string;
  count: number;
};

let databasePromise: Promise<SQLite.SQLiteDatabase> | undefined;
let initializationPromise: Promise<void> | undefined;

const getDatabase = async () => {
  databasePromise ??= SQLite.openDatabaseAsync('workout_logs.db');
  return databasePromise;
};

export async function initializeWorkoutLogDb() {
  initializationPromise ??= (async () => {
    const db = await getDatabase();
    await db.execAsync(`
      PRAGMA journal_mode = WAL;

      CREATE TABLE IF NOT EXISTS workout_logs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        day_id TEXT NOT NULL,
        exercise_id TEXT NOT NULL,
        exercise_name TEXT NOT NULL,
        selected_exercise_name TEXT NOT NULL,
        weight TEXT NOT NULL,
        weight_type TEXT NOT NULL,
        weight_unit TEXT NOT NULL,
        reps TEXT NOT NULL,
        created_at INTEGER NOT NULL
      );

      CREATE INDEX IF NOT EXISTS workout_logs_exercise_idx
        ON workout_logs (day_id, exercise_id, created_at DESC);
    `);
  })();

  return initializationPromise;
}

export async function insertWorkoutLog(log: NewWorkoutLog) {
  await initializeWorkoutLogDb();
  const db = await getDatabase();
  const createdAt = Date.now();
  const result = await db.runAsync(
    `INSERT INTO workout_logs (
      day_id,
      exercise_id,
      exercise_name,
      selected_exercise_name,
      weight,
      weight_type,
      weight_unit,
      reps,
      created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    log.dayId,
    log.exerciseId,
    log.exerciseName,
    log.selectedExerciseName,
    log.weight,
    log.weightType,
    log.weightUnit,
    log.reps,
    createdAt,
  );

  return {
    id: result.lastInsertRowId,
    ...log,
    createdAt,
  };
}

export async function getWorkoutLogsForExercise(dayId: string, exerciseId: string) {
  await initializeWorkoutLogDb();
  const db = await getDatabase();
  return db.getAllAsync<WorkoutLog>(
    `SELECT
      id,
      day_id AS dayId,
      exercise_id AS exerciseId,
      exercise_name AS exerciseName,
      selected_exercise_name AS selectedExerciseName,
      weight,
      weight_type AS weightType,
      weight_unit AS weightUnit,
      reps,
      created_at AS createdAt
    FROM workout_logs
    WHERE day_id = ? AND exercise_id = ?
    ORDER BY created_at DESC`,
    dayId,
    exerciseId,
  );
}

export async function getWorkoutLogCountsForDay(dayId: string) {
  await initializeWorkoutLogDb();
  const db = await getDatabase();
  return db.getAllAsync<ExerciseLogCount>(
    `SELECT exercise_id AS exerciseId, COUNT(*) AS count
    FROM workout_logs
    WHERE day_id = ?
    GROUP BY exercise_id`,
    dayId,
  );
}
