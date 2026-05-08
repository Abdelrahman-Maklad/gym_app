import { Exercise } from '../data/workout';

export type RootStackParamList = {
  Home: undefined;
  Schedule: undefined;
  WorkoutDay: { dayId: string };
  Logger: { exercise: Exercise };
  Timer: undefined;
  WarmUp: undefined;
  Notes: undefined;
};
