import { useFonts } from 'expo-font';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { fontSources } from '@ds/art/native';
import { AppProvider } from '@ds/react-native';
import App from './App';

export default function Root() {
  const [ready] = useFonts(fontSources);
  if (!ready) return null;

  return (
    <SafeAreaProvider>
      <AppProvider>
        <App />
      </AppProvider>
    </SafeAreaProvider>
  );
}
