import { useEffect, useRef, useState } from 'react';
import { createStore, useLatest, useMachine, type MachineSpec, type Store } from './machine.ts';
import { ratioOf } from './number-input.ts';
import { soundGate, type SoundGate } from './sound-gate.ts';

/** Mikrofonun bildirdikleri. `level` 0 ile 1 arası ses yüksekliğidir. */
export type SpeechAdapterEvent =
  | { type: 'listening' }
  | { type: 'level'; level: number }
  | { type: 'processing' }
  | { type: 'heard'; text: string }
  | { type: 'not-heard' }
  | { type: 'denied' }
  | { type: 'unavailable' };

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

/** Konuşmanın hâli. `denied`: izin yok. `unavailable`: cihaz dinleyemiyor. */
export type SpeechPhase = 'idle' | 'asking' | 'listening' | 'processing' | 'heard' | 'not-heard' | 'denied' | 'unavailable';

/** Konuşmanın durumu. */
export interface SpeechState {
  phase: SpeechPhase;
  /** Duyulan söz. */
  text: string | null;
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
    initial: { phase: 'idle', text: null },
    reduce(state, event) {
      const busy = isSpeechBusy(state.phase);
      switch (event.type) {
        case 'start':
          return busy ? state : { phase: 'asking', text: null };
        case 'stop':
          if (state.phase === 'asking') return { phase: 'idle', text: null };
          return state.phase === 'listening' ? { ...state, phase: 'processing' } : state;
        case 'cancel':
          return busy ? { phase: 'idle', text: null } : state;
        case 'listening':
          return state.phase === 'asking' ? { ...state, phase: 'listening' } : state;
        case 'processing':
          return state.phase === 'listening' ? { ...state, phase: 'processing' } : state;
        case 'heard':
          // Vazgeçtikten sonra gelen sonuç sayılmaz.
          return busy ? { phase: 'heard', text: event.text } : state;
        case 'not-heard':
        case 'denied':
        case 'unavailable':
          return busy ? { phase: event.type, text: null } : state;
      }
    },
  };
}

/** `useSpeech` ayarları. */
export interface SpeechOptions {
  createSpeech: CreateSpeech;
  onHeard?: ((text: string) => void) | undefined;
  onPhaseChange?: ((phase: SpeechPhase) => void) | undefined;
  gate?: SoundGate | undefined;
}

/** Konuşmayı yürütür. Dinlerken çalan kelime durur, efektler susar. */
export function useSpeech(options: SpeechOptions) {
  const { createSpeech, onHeard, onPhaseChange, gate = soundGate } = options;
  const held = useRef<{ adapter: SpeechAdapter | null; release: (() => void) | null }>({ adapter: null, release: null });
  // Ses yüksekliği saniyede onlarca kez değişir; bileşeni yenilemez, dalga onu doğrudan okur.
  const [level] = useState<Store<number>>(() => createStore(0));
  const create = useLatest(createSpeech);
  const [state, send] = useMachine(speech(), (next, previous) => {
    if (!isSpeechBusy(next.phase)) {
      held.current.release?.();
      held.current.release = null;
      level.set(0);
    }
    if (next.phase === previous.phase) return;
    onPhaseChange?.(next.phase);
    if (next.phase === 'heard' && next.text !== null) onHeard?.(next.text);
  });

  useEffect(() => {
    const current = held.current;
    return () => {
      current.adapter?.dispose();
      current.adapter = null;
      send({ type: 'cancel' });
    };
  }, [send]);

  const cancel = () => {
    held.current.adapter?.cancel();
    send({ type: 'cancel' });
  };
  const start = () => {
    if (isSpeechBusy(state.phase)) return;
    const current = held.current;
    current.release = gate.speak(cancel);
    send({ type: 'start' });
    current.adapter ??= create.current((event) => {
      if (event.type === 'level') level.set(ratioOf(event.level, 1));
      else send(event);
    });
    current.adapter.start();
  };
  const stop = () => {
    if (state.phase === 'asking') return cancel();
    held.current.adapter?.stop();
    send({ type: 'stop' });
  };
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
