import { lazy, Suspense, useState } from 'react';
import { StyleSheet } from 'react-native';
import { useFonts } from 'expo-font';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { initialWindowMetrics, SafeAreaProvider } from 'react-native-safe-area-context';
import { fontSources } from '@tofygo/art/native';
import { useAddress, type Address } from './address.ts';
import { Catch } from './Catch.tsx';
import { Sound } from './Sound.tsx';
import { Stage } from './Stage.tsx';
import { loadStories, Shown } from './stories.tsx';
import { Tour } from './Tour.tsx';

/** Açılış bağlantı vermediyse Storybook gelir; tur ve tek hikâye onu hiç yüklemez. */
const Storybook = lazy(async () => ({ default: (await import('./storybook.tsx')).Storybook }));

/** `tofygo://story?id=dialog--default&theme=dark`: tek hikâye, tam ekran. Dokunma denemesi bunu açar. */
function OneStory({ id = '', theme = 'light' }: { id?: string; theme?: 'light' | 'dark' | 'auto' }) {
  const [stories] = useState(() => loadStories((file, error) => console.error(file, error)));
  const story = stories.get(id);
  if (!story) throw new Error(`Böyle bir hikâye yok: ${id}`);
  return (
    <Stage id={id} theme={theme} parameters={story.parameters}>
      <Shown story={story} />
    </Stage>
  );
}

function Page({ page, query }: Address) {
  if (page === 'tour') return <Tour key={JSON.stringify(query)} query={query} />;
  if (page === 'story') return <OneStory key={JSON.stringify(query)} {...query} />;
  if (page === 'sound') return <Sound />;
  return (
    <Suspense>
      <Storybook />
    </Suspense>
  );
}

export function App() {
  const [ready, error] = useFonts(fontSources);
  const address = useAddress();
  if (error) throw error;
  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider initialMetrics={initialWindowMetrics}>
        <KeyboardProvider>
          <Catch>{ready && address && <Page {...address} />}</Catch>
        </KeyboardProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({ root: { flex: 1 } });
