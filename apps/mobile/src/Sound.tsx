import { useMemo, useState } from 'react';
import { soundSources } from '@ds/motion/native';
import { AudioPlayer, SafeAreaScreen, Stack, Text, AppProvider, type CreateAudio } from '@ds/react-native';
import { createAudio } from './adapters/audio.ts';

/** Telefonda `require` dosyanın numarasını verir. */
const cityDone = soundSources['city-done'][0] as number;

/**
 * `tofygo://sound`: gerçek ses dosyası, gerçek çalıcı. Hikâyeler sesi taklit eder, burası etmez.
 * Kısa ses, dokunma denemesi ekrana bakana kadar biter; o yüzden kaç kez bittiği yazılır.
 */
export function Sound() {
  const [ends, setEnds] = useState(0);
  const counted = useMemo<CreateAudio>(
    () => (source, emit) =>
      createAudio(source, (event) => {
        if (event.type === 'ended') setEnds((known) => known + 1);
        emit(event);
      }),
    [],
  );
  return (
    <AppProvider createAudio={counted}>
      <SafeAreaScreen>
        <Stack gap="md" padding="md">
          <AudioPlayer title="City finished" source={cityDone} transcript="Three stamps and a drum." />
          <Text>{`Played ${ends}`}</Text>
        </Stack>
      </SafeAreaScreen>
    </AppProvider>
  );
}
