import { useFonts } from 'expo-font';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { fontSources } from '@tofygo/art/native';
import { TofyProvider } from '@tofygo/react-native';
import App from './App';

export default function Root() {
  const [ready] = useFonts(fontSources);
  if (!ready) return null;

  return (
    <SafeAreaProvider>
      <TofyProvider>
        <App />
      </TofyProvider>
    </SafeAreaProvider>
  );
}
