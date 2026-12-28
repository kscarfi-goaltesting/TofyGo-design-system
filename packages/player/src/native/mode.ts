import { soundGate, type CreateAudio, type Player } from '@ds/core';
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

/**
 * Efekt ve müzik telefonun sessiz tuşuna uyar, öğretilen kelime uymaz: ses kelimeden önce açılır, kelime bitince kapanır.
 * Öteki uygulamaların sesi durmaz. Kayıt sürerken ayara dokunulmaz: `allowsRecording` verilmeyen her yazış kaydı durdurur.
 */
export function silentMode({ settings }: Pick<SoundPlayer, 'settings'>): NonNullable<Player['aloud']> {
  let ready: Promise<unknown> | undefined;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const raise = () => (ready ??= Promise.race([apply(heard), new Promise((done) => setTimeout(done, patience))]));
  const rest = () => {
    const { effects, music } = settings.get();
    if (!effects && !music) return void raise();
    ready = undefined;
    void apply(silenced);
  };
  const settle = () => {
    clearTimeout(timer);
    const turn = soundGate.get();
    // Kelimeyi uygulama kendi çalıcısıyla da çalabilir: kapıyı tuttuğu an ses açılır.
    if (turn === 'word') void raise();
    if (turn === null) timer = setTimeout(rest, pause);
  };
  soundGate.subscribe(settle);
  settings.subscribe(settle);
  // Açılış sesi ilk saniyede gelir: ayar ondan önce yazılır.
  rest();

  return (createAudio: CreateAudio): CreateAudio =>
    (source, emit) => {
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
