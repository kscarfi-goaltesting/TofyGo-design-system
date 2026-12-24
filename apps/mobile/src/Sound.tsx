import { soundSources } from '@tofygo/motion/native';
import { AudioPlayer, SafeAreaScreen, TofyProvider } from '@tofygo/react-native';
import { createAudio } from './adapters/audio.ts';

/** Telefonda `require` dosyanın numarasını verir. */
const cityDone = soundSources['city-done'][0] as number;

/** `tofygo://sound`: gerçek ses dosyası, gerçek çalıcı. Hikâyeler sesi taklit eder, burası etmez. */
export const Sound = () => (
  <TofyProvider createAudio={createAudio}>
    <SafeAreaScreen>
      <AudioPlayer title="City finished" source={cityDone} transcript="Three stamps and a drum." />
    </SafeAreaScreen>
  </TofyProvider>
);
