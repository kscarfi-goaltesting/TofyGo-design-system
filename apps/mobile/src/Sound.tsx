import { useEffect, useMemo, useState } from 'react';
import { aloud } from '@ds/player/native';
import manifest from '@ds/player/manifest.json';
import { AppProvider, AudioPlayer, Button, Heading, SafeAreaScreen, Stack, Switch, Text, useSoundSettings, type CreateAudio, type MomentName } from '@ds/react-native';
import testSound from '../assets/deneme-sesi.m4a';
import { createAudio } from './adapters/audio.ts';
import { music, player } from './player.ts';

/** Kelime telefon sessizdeyken de duyulur, efekt ve müzik duyulmaz. */
const createWord = aloud(createAudio, player);

const moments = [...new Set([...Object.keys(manifest.haptics.moments), ...manifest.sounds.map(({ name }) => name)])] as MomentName[];
const labels = { effects: 'Sounds', haptics: 'Vibration', music: 'Music' };

/** Üç kanalın anahtarı ve her an için bir buton: titreşim deneme kartı buradan denenir. */
function Moments() {
  const { store, values } = useSoundSettings();
  useEffect(() => {
    music.start('calm');
    return () => music.stop();
  }, []);
  return (
    <>
      <Heading level={2}>Moments</Heading>
      {store?.channels.map((channel) => <Switch key={channel} label={labels[channel]} checked={values[channel]} onChange={(on) => store.set({ [channel]: on })} />)}
      {moments.map((name) => (
        // Telefon karakterin seslerini ve imzaları baştan yüklemez. Hazır ses yinelenmez: 60 ms içindeki aynı an tek sayılır.
        <Button key={name} variant="secondary" size="md" moment={name} onPress={() => void player.load(name).then(() => player.play(name))}>
          {name}
        </Button>
      ))}
    </>
  );
}

/**
 * `tofygo://sound`: gerçek ses dosyası, gerçek çalıcı. Hikâyeler sesi taklit eder, burası etmez.
 * Kısa ses, dokunma denemesi ekrana bakana kadar biter; o yüzden kaç kez bittiği yazılır.
 */
export function Sound() {
  const [ends, setEnds] = useState(0);
  const counted = useMemo<CreateAudio>(
    () => (source, emit) =>
      createWord(source, (event) => {
        if (event.type === 'ended') setEnds((known) => known + 1);
        emit(event);
      }),
    [],
  );
  return (
    <AppProvider createAudio={counted} player={player}>
      <SafeAreaScreen scroll>
        <Stack gap="md" padding="md">
          {/* Üç saniyelik düz bir ton: markanın sesi değildir, ses dosyası olmayan markada da durur. */}
          <AudioPlayer title="Test sound" source={testSound} transcript="One long note." />
          <Text>{`Played ${ends}`}</Text>
          <Moments />
        </Stack>
      </SafeAreaScreen>
    </AppProvider>
  );
}
