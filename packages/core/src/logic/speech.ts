import { useEffect, useRef, useState } from 'react';
import { systemClock, type Clock, type TimerHandle } from './clock.ts';
import { useMoment } from './effects.ts';
import { useLatest, useMachine, type MachineSpec } from './machine.ts';
import { createStore, type Store } from './store.ts';
import { ratioOf } from './number.ts';
import { soundGate, type SoundGate } from './sound-gate.ts';
import { timing } from './timing.ts';

/**
 * Mikrofonun bildirdikleri.
 * `listening`: kayıt başladı. `processing`: kayıt kapandı, söz işleniyor; kapanır kapanmaz bildirilir, "kayıt bitti" sesi bunu bekler.
 * `level` 0 ile 1 arası ses yüksekliğidir; bildirilirse sessizlikte ne kadar bekleneceğine bileşen karar verir.
 */
export type SpeechAdapterEvent =
  | { type: 'listening' }
  | { type: 'level'; level: number }
  | { type: 'processing' }
  | { type: 'heard'; text: string }
  | { type: 'not-heard' }
  | { type: 'denied' }
  | { type: 'unavailable' }
  | { type: 'noisy' }
  | { type: 'offline' };

/** Platformun dinleyicisi. İzni o ister, sesi o tanır. */
export interface SpeechAdapter {
  start(): void;
  /** Konuşma bitti; duyulanı işler. */
  stop(): void;
  /** Vazgeçildi; duyulan atılır. */
  cancel(): void;
  dispose(): void;
}

/** Dinleyiciyi kuran işlev. İlk dokunuşta çağrılır; izin ancak o zaman istenir. */
export type CreateSpeech = (emit: (event: SpeechAdapterEvent) => void) => SpeechAdapter;

/**
 * Konuşmanın hâli. `asking`: "sıra sende" sesi çalıyor ya da izin bekleniyor. `denied`: izin yok. `unavailable`: mikrofon yok ya da cihaz dinleyemiyor.
 * `noisy`: ortam gürültülü. `offline`: bağlantı yok. Son dördü ve `not-heard` yanlış cevap değildir.
 */
export type SpeechPhase = 'idle' | 'asking' | 'listening' | 'processing' | 'heard' | 'not-heard' | 'denied' | 'unavailable' | 'noisy' | 'offline';

/** Konuşmanın durumu. */
export interface SpeechState {
  phase: SpeechPhase;
  /** Duyulan söz. */
  text: string | null;
  /** Arka arkaya kaç kez duyulmadı. Yardım bununla basamak basamak artar, duyulunca sıfırlanır. */
  misses: number;
}

/** Konuşmada olabilecekler. */
export type SpeechEvent = { type: 'start' } | { type: 'stop' } | { type: 'cancel' } | Exclude<SpeechAdapterEvent, { type: 'level' }>;

/** Mikrofon açık ya da söz işleniyor mu? */
export function isSpeechBusy(phase: SpeechPhase): boolean {
  return phase === 'asking' || phase === 'listening' || phase === 'processing';
}

/** Dokun ve konuş. Basılı tutmak gerekmez; ikinci dokunuş sözü bitirir. */
export function speech(): MachineSpec<SpeechState, SpeechEvent> {
  return {
    initial: { phase: 'idle', text: null, misses: 0 },
    reduce(state, event) {
      const busy = isSpeechBusy(state.phase);
      switch (event.type) {
        case 'start':
          return busy ? state : { ...state, phase: 'asking', text: null };
        case 'stop':
          if (state.phase === 'asking') return { ...state, phase: 'idle', text: null };
          return state.phase === 'listening' ? { ...state, phase: 'processing' } : state;
        case 'cancel':
          return busy ? { ...state, phase: 'idle', text: null } : state;
        case 'listening':
          return state.phase === 'asking' ? { ...state, phase: 'listening' } : state;
        case 'processing':
          return state.phase === 'listening' ? { ...state, phase: 'processing' } : state;
        case 'heard':
          // Vazgeçtikten sonra gelen sonuç sayılmaz.
          return busy ? { phase: 'heard', text: event.text, misses: 0 } : state;
        case 'not-heard':
          return busy ? { phase: 'not-heard', text: null, misses: state.misses + 1 } : state;
        case 'denied':
        case 'unavailable':
        case 'noisy':
        case 'offline':
          return busy ? { ...state, phase: event.type, text: null } : state;
      }
    },
  };
}

/** Duyulmayınca gelen yardım: önce örnek yeniden çalar, sonra yavaş çalar ve kelime parçalanır, sonra başka bir yol önerilir. */
export type SpeechHelp = 'none' | 'again' | 'slow' | 'other-way';

/** Kaç kez duyulmadıysa ona göre yardım. */
export const speechHelp = (misses: number): SpeechHelp => (misses <= 0 ? 'none' : misses === 1 ? 'again' : misses === 2 ? 'slow' : 'other-way');

/** `useSpeechHelp` ayarları. */
export interface SpeechHelpOptions {
  phase: SpeechPhase;
  misses?: number | undefined;
  /** Örneği çalar: olağan hızda ya da yavaş. */
  onSample?: ((speed: 'normal' | 'slow') => void) | undefined;
}

/** Yardımın basamağı. Örnek, "kayıt bitti" sesinden sonra kendiliğinden çalar; mikrofon kendiliğinden açılmaz. */
export function useSpeechHelp({ phase, misses = 0, onSample }: SpeechHelpOptions): SpeechHelp {
  const help = speechHelp(misses);
  const sample = useLatest(onSample);
  const speed = phase !== 'not-heard' ? null : help === 'again' ? 'normal' : help === 'slow' ? 'slow' : null;
  useEffect(() => {
    if (speed === null) return;
    const timer = setTimeout(() => sample.current?.(speed), timing.characterBreath);
    return () => clearTimeout(timer);
  }, [speed, misses, sample]);
  return help;
}

/** `useSpeech` ayarları. */
export interface SpeechOptions {
  createSpeech: CreateSpeech;
  /**
   * Kimin konuştuğu. Çocuk düşünür ve duraksar: sessizlikte daha uzun beklenir.
   * @default 'child'
   */
  speaker?: 'child' | 'adult' | undefined;
  /** Yeni kelimeye geçince değiştirilir: konuşma ve yardım baştan başlar. */
  resetKey?: string | number | undefined;
  onHeard?: ((text: string) => void) | undefined;
  onPhaseChange?: ((phase: SpeechPhase) => void) | undefined;
  gate?: SoundGate | undefined;
  clock?: Clock | undefined;
}

/** Bunun altı sessizliktir. */
const voice = 0.12;

/**
 * Konuşmayı yürütür. Sıra değişmez: çalan kelime susar, "sıra sende" duyulur ve biter, kayıt başlar, kayıt kapanır, "kayıt bitti" duyulur.
 * Kayıt sürerken efekt, müzik ve titreşim yoktur; hepsi kaydın içine girerdi.
 */
export function useSpeech(options: SpeechOptions) {
  const { createSpeech, speaker = 'child', resetKey, onHeard, onPhaseChange, gate = soundGate, clock = systemClock } = options;
  const moment = useMoment(gate);
  const held = useRef<{ adapter: SpeechAdapter | null; release: (() => void) | null; timer: TimerHandle | null; unhold: (() => void) | null; open: boolean; spoke: boolean; quietAt: number }>({ adapter: null, release: null, timer: null, unhold: null, open: false, spoke: false, quietAt: 0 });
  // Ses yüksekliği saniyede onlarca kez değişir; bileşeni yenilemez, dalga onu doğrudan okur.
  const [level] = useState<Store<number>>(() => createStore(0));
  const create = useLatest(createSpeech);
  const patience = speaker === 'adult' ? { start: timing.speechStartAdult, pause: timing.speechPauseAdult } : { start: timing.speechStart, pause: timing.speechPause };
  const [state, send] = useMachine(
    speech(),
    (next, previous) => {
      if (next.phase === previous.phase) return;
      onPhaseChange?.(next.phase);
      if (next.phase === 'heard' && next.text !== null) onHeard?.(next.text);
    },
    resetKey,
  );

  const unwait = () => {
    if (held.current.timer !== null) clock.clearTimeout(held.current.timer);
    held.current.timer = null;
    held.current.unhold?.();
    held.current.unhold = null;
  };
  /** Kayıt kapandı: kapı açılır, ancak ondan sonra ses duyulur. Mikrofon hiç açılmadıysa bitecek bir kayıt da yoktur. */
  const close = () => {
    const current = held.current;
    const wasOpen = current.open;
    unwait();
    current.release?.();
    current.release = null;
    current.open = false;
    level.set(0);
    if (wasOpen) current.quietAt = clock.now() + moment('recorded');
  };
  const cancel = () => {
    if (held.current.release) held.current.adapter?.cancel();
    close();
    send({ type: 'cancel' });
  };
  const finish = () => {
    held.current.adapter?.stop();
    send({ type: 'stop' });
  };
  /** Sessizlikte hemen kapanmaz. İlk söz için uzun, söz duyulduktan sonra daha kısa beklenir; ses gelince sayaç durur. */
  const listen = (loudness: number) => {
    const current = held.current;
    level.set(loudness);
    if (!current.open) return;
    if (loudness >= voice) {
      current.spoke = true;
      unwait();
    } else current.timer ??= clock.setTimeout(finish, current.spoke ? patience.pause : patience.start);
  };
  const hear = useLatest((event: SpeechAdapterEvent) => {
    if (event.type === 'level') return listen(ratioOf(event.level, 1));
    const current = held.current;
    if (event.type === 'listening') current.open = current.release !== null;
    else close();
    // Söz hemen tanınırsa sonuç "kayıt bitti" sesinin bitmesini bekler: üstüne binerse çocuk "doğru"yu duymaz.
    const wait = event.type === 'listening' || event.type === 'processing' ? 0 : current.quietAt - clock.now();
    if (wait <= 0) return send(event);
    send({ type: 'processing' });
    current.timer = clock.setTimeout(() => {
      current.timer = null;
      send(event);
    }, wait);
  });

  const drop = useLatest(() => {
    held.current.adapter?.dispose();
    held.current.adapter = null;
    held.current.open = false;
    close();
    send({ type: 'cancel' });
  });
  useEffect(() => () => drop.current(), [send, drop]);

  const start = () => {
    const current = held.current;
    if (isSpeechBusy(state.phase) || current.release !== null || current.timer !== null || current.unhold) return;
    gate.hush();
    send({ type: 'start' });
    const open = () => {
      current.timer = null;
      current.spoke = false;
      current.release = gate.record(cancel);
      current.adapter ??= create.current((event) => hear.current(event));
      current.adapter.start();
    };
    // Ses ve titreşim kapalıysa beklenecek bir şey yoktur: mikrofon dokunuşla birlikte açılır.
    const ask = () => {
      const wait = moment('your-turn');
      if (wait > 0) current.timer = clock.setTimeout(open, wait);
      else open();
    };
    if (gate.get() === null) return ask();
    // Kelimeyi uygulama kendisi çalıyorsa buradan susturulamaz: bitmesi beklenir, yoksa kaydın içine girer.
    current.unhold = gate.subscribe(() => {
      if (gate.get() !== null) return;
      current.unhold?.();
      current.unhold = null;
      ask();
    });
  };
  const stop = () => (state.phase === 'asking' ? cancel() : finish());
  return {
    ...state,
    isBusy: isSpeechBusy(state.phase),
    level: level as Pick<Store<number>, 'get' | 'subscribe'>,
    start,
    stop,
    cancel,
    toggle: () => (isSpeechBusy(state.phase) ? stop() : start()),
  };
}
