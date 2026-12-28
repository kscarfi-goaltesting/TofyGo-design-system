import { useFonts } from 'expo-font';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { fontSources } from '@ds/art/native';
import { ListenIcon } from '@ds/icons/icons/Listen';
import { AppProvider, Button, SafeAreaScreen } from '@ds/react-native';

export default function App() {
  const [ready] = useFonts(fontSources);
  if (!ready) return null;

  return (
    <SafeAreaProvider>
      <AppProvider>
        <SafeAreaScreen>
          <Button icon={ListenIcon} onPress={() => console.log('Listen')}>
            Listen
          </Button>
        </SafeAreaScreen>
      </AppProvider>
    </SafeAreaProvider>
  );
}
