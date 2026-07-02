import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { LanguageProvider } from './src/context/LanguageContext';
import { RestTimerProvider } from './src/context/RestTimerContext';
import { WorkoutLogProvider } from './src/context/WorkoutLogContext';
import { RootNavigator } from './src/navigation/RootNavigator';

export default function App() {
  const [fontsLoaded] = useFonts({
    BadeenDisplay: require('./assets/fonts/BadeenDisplay-Regular.ttf'),
  });

  if (!fontsLoaded) {
    return <View style={{ flex: 1, backgroundColor: '#05070A' }} />;
  }

  return (
    <SafeAreaProvider>
      <LanguageProvider>
        <WorkoutLogProvider>
          <RestTimerProvider>
            <StatusBar style="light" />
            <RootNavigator />
          </RestTimerProvider>
        </WorkoutLogProvider>
      </LanguageProvider>
    </SafeAreaProvider>
  );
}
