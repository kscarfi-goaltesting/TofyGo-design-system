import { soundGate, type CreateAudio } from '@ds/core';
import { setAudioModeAsync, type AudioMode } from 'expo-audio';
import type { SoundPlayer } from '../player.ts';

// expo-audio sessiz modu tek oynatıcı için ayarlamaz: ayar uygulamanın tamamınındır ve verilmeyen alan başa döner.
const heard: Partial<AudioMode> = { playsInSilentMode: true, interruptionMode: 'mixWithOthers' };
const silenced: Partial<AudioMode> = { playsInSilentMode: false, interruptionMode: 'mixWithOthers' };
/** Kelime bittikten sonra bu kadar beklenir, ms: art arda gelen kelimelerde ayar gidip gelmez. */
const pause = 250;
/** Telefon ayarı bu sürede yapmazsa kelime yine de başlar, ms. */
const patience = 200;

const apply = (mode: Partial<AudioMode>): Promise<void> => setAudioModeAsync(mode).catch(() => {});
/** Sessiz modu `aloud` yönetiyorsa başkası dokunmaz. */
let managed = false;

/** Efekt ya da müzik açılınca bir kez: kelime sessizdeyken de duyulur, öteki uygulamaların sesi durmaz. */
export function shareSpeaker(): void {
  if (!managed) void apply(heard);
}

/**
 * Efekt ve müzik telefonun sessiz tuşuna uyar, kelime uymaz: `createAudio={aloud(createAudio, player)}`.
 * Kullanılmazsa kelime yine her zaman duyulur, ama efekt ve müzik sessizde de çalar. Mikrofon açıkken ayara dokunulmaz.
 */
export function aloud(createAudio: CreateAudio, { settings }: Pick<SoundPlayer, 'settings'>): CreateAudio {
  managed = true;
  let ready: Promise<unknown> | undefined;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const raise = () => (ready ??= Promise.race([apply(heard), new Promise((done) => setTimeout(done, patience))]));
  const settle = () => {
    clearTimeout(timer);
    if (soundGate.get() !== null) return;
    timer = setTimeout(() => {
      const { effects, music } = settings.get();
      if (!effects && !music) return void raise();
      ready = undefined;
      void apply(silenced);
    }, pause);
  };
  soundGate.subscribe(settle);
  settings.subscribe(settle);
  settle();

  return (source, emit) => {
    const word = createAudio(source, emit);
    let turn = 0;
    return {
      ...word,
      play() {
        const mine = ++turn;
        void raise().then(() => mine === turn && word.play());
      },
      pause() {
        turn++;
        word.pause();
      },
      dispose() {
        turn++;
        word.dispose();
      },
    };
  };
}
