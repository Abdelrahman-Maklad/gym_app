import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { colors } from '../theme';
import { HomeScreen } from '../screens/HomeScreen';
import { ScheduleScreen } from '../screens/ScheduleScreen';
import { WorkoutDayScreen } from '../screens/WorkoutDayScreen';
import { LoggerScreen } from '../screens/LoggerScreen';
import { TimerScreen } from '../screens/TimerScreen';
import { WarmUpScreen } from '../screens/WarmUpScreen';
import { NotesScreen } from '../screens/NotesScreen';
import { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.background,
    card: colors.background,
    text: colors.text,
    border: 'transparent',
  },
};

export function RootNavigator() {
  return (
    <NavigationContainer theme={theme}>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Schedule" component={ScheduleScreen} />
        <Stack.Screen name="WorkoutDay" component={WorkoutDayScreen} />
        <Stack.Screen name="Logger" component={LoggerScreen} />
        <Stack.Screen name="Timer" component={TimerScreen} />
        <Stack.Screen name="WarmUp" component={WarmUpScreen} />
        <Stack.Screen name="Notes" component={NotesScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
