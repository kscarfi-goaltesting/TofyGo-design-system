import { createAudioPlayer, type AudioSource } from 'expo-audio';
import { AppState } from 'react-native';
import { soundFiles } from '../../generated/native/sounds.js';
import { overlapping } from '../rules.ts';
import type { SoundOutput, Voice } from '../timeline.ts';

const files = soundFiles as Readonly<Record<string, AudioSource>>;
/**
 * Hep hazır duran ve istendikçe yüklenen dosyaların en çoğu. Android bir uygulamaya 40 ses kanalı verir;
 * kelimeye, müziğe ve videoya yer kalır. Sırada sona kalan karakter sesleri istenince yüklenir.
 */
const kept = 30;
const spare = 4;
/** Başa sarma bu sürede bitmezse ses atılır, ms. Dokunuştan bu kadar sonra gelen ses yersizdir. */
const patience = 120;
/** Hoparlörün gecikmesi, ms. expo-audio bildirmez; mikrofon sesin sonunu duymasın diye süreye eklenir. */
const late = 60;
/** Sönmenin basamakları. Telefonda ses düzeyi rampayla değil adımla iner. */
const steps = 4;
/** Yüklenmeyen dosya sıradakini bu kadar bekletir, ms. */
const stuck = 1000;
/** Başlayalı bu kadar olmamış sesten gelen "bitti" haberi bir önceki çalışındır, ms. */
const fresh = 50;

interface Slot {
  /** Dosya çalmaya hazır olunca ya da açılamayınca çözülür. */
  ready: Promise<unknown>;
  play(gain: number, lead: number): Voice | undefined;
  release(): void;
}

/** Bir dosyanın tek oynatıcısı. Bitince kendini başa sarar, sonraki çalış beklemeden başlar. */
function slotOf(file: string, onBroken: () => void): Slot {
  const player = createAudioPlayer(files[file]!, { updateInterval: 60_000, keepAudioSessionActive: true });
  // Android biten sesi yüklü saymaz; bir kez yüklendiği burada tutulur. Yüklenmemiş seste sarmak iPhone'da uygulamayı kapatır.
  let loaded = false;
  let place: 'start' | 'moving' | 'away' = 'start';
  /** Durduğu ve bitince döneceği yer, ms. Hareket azaltılınca ses ilk vuruşundan başlar. */
  let home = 0;
  /** Sarma bitince çalınacaksa en geç ne zaman. */
  let until = 0;
  let started = 0;
  let take = 0;
  let released = false;
  let timers: ReturnType<typeof setTimeout>[] = [];
  let settle = () => {};
  const ready = new Promise<void>((done) => (settle = done));
  timers.push(setTimeout(settle, stuck));

  const start = () => {
    until = 0;
    started = Date.now();
    place = 'away';
    player.play();
  };
  /** iPhone sarma bitmeden gelen "çal" komutunu yutar: önce yerine varılır. Yer yolda değiştiyse bir daha sarılır. */
  const rewind = () => {
    // Android durdurulmayan sesi, sarınca kendiliğinden çalar.
    player.pause();
    if (place === 'moving') return;
    place = 'moving';
    const to = home;
    const arrive = () => {
      if (released) return;
      place = to === home ? 'start' : 'away';
      if (to !== home) rewind();
      else if (Date.now() <= until) start();
    };
    player.seekTo(to / 1000).then(arrive, arrive);
  };
  const still = () => {
    timers.forEach(clearTimeout);
    timers = [];
  };
  const watch = player.addListener('playbackStatusUpdate', (status) => {
    if (status.error) {
      settle();
      return onBroken();
    }
    if (status.isLoaded) {
      loaded = true;
      settle();
    }
    // Uygulamaya dönülünce telefon yarım kalan sesi kendisi sürdürebilir: o da bitince başa sarılır.
    if (status.didJustFinish && place !== 'moving' && Date.now() - started >= fresh) rewind();
  });

  return {
    ready,
    play(gain, lead) {
      if (!loaded) return undefined;
      const mine = ++take;
      still();
      player.volume = gain;
      if (place === 'start' && home === lead) start();
      else {
        home = lead;
        until = Date.now() + patience;
        rewind();
      }
      return {
        late,
        fade(ms) {
          if (mine !== take) return;
          until = 0;
          if (place !== 'away') return;
          still();
          for (let step = 1; step <= steps; step++) {
            timers.push(
              setTimeout(() => {
                player.volume = gain * (1 - step / steps);
                if (step === steps) rewind();
              }, (ms * step) / steps),
            );
          }
        },
      };
    },
    release() {
      released = true;
      take++;
      still();
      settle();
      watch.remove();
      // `remove()` yetmez: yalnızca listeden siler, ses çözücüsü açık kalır.
      player.release();
    },
  };
}

/** Her dosyanın bir oynatıcısı olur ve yeniden kullanılır. Efektler kapanınca hepsi bırakılır. */
export function nativeSounds(): SoundOutput {
  /** Eklendikleri sırayla: yer açmak için ilk çıkan en eskisidir. */
  const slots = new Map<string, Slot>();
  let steady = new Set<string>();
  let app: { remove(): void } | undefined;
  /** Süren ses ve yerini ona bırakmakta olanlar. */
  let voices: Voice[] = [];

  const drop = (file: string) => {
    slots.get(file)?.release();
    slots.delete(file);
  };
  const add = (file: string): Slot | undefined => {
    const known = slots.get(file);
    if (known) return known;
    if (!steady.has(file)) {
      const extra = [...slots.keys()].filter((name) => !steady.has(name));
      if (extra.length >= spare) drop(extra[0]!);
    }
    try {
      const slot = slotOf(file, () => drop(file));
      slots.set(file, slot);
      return slot;
    } catch {
      // Dosya açılamadı: an sessiz geçer.
      return undefined;
    }
  };

  return {
    open(list) {
      if (app) return;
      app = AppState.addEventListener('change', (state) => state === 'background' && voices.forEach((voice) => voice.fade(0)));
      steady = new Set(list.slice(0, kept));
      // Sırayla: hepsi birden kurulursa uygulamanın ilk ekranı takılır.
      void (async () => {
        for (const file of steady) {
          if (!app) return;
          await add(file)?.ready;
        }
      })();
    },
    close() {
      app?.remove();
      app = undefined;
      steady = new Set();
      [...slots.keys()].forEach(drop);
    },
    async load(file) {
      await add(file)?.ready;
    },
    play(file, gain, lead) {
      if (AppState.currentState === 'background') return undefined;
      const voice = add(file)?.play(gain, lead);
      if (voice) voices = [...voices, voice].slice(-overlapping);
      return voice;
    },
  };
}
