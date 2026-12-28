import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { AudioSource, SharedAudio, VideoSource } from '../components/shared.ts';
import { useLatest, useMachine, type MachineSpec } from './machine.ts';
import { soundGate, type SoundGate } from './sound-gate.ts';

/** Çalıcının bildirdikleri. Süreler saniyedir. */
export type AudioAdapterEvent =
  | { type: 'ready'; duration: number }
  | { type: 'playing' }
  | { type: 'waiting' }
  | { type: 'time'; position: number }
  | { type: 'ended' }
  | { type: 'error' };

/** Platformun çalıcısı. Çekirdek onu yalnızca bu arayüzle tanır. */
export interface AudioAdapter {
  play(): void;
  pause(): void;
  /** Ses daha yüklenmeden de gelebilir: hatadan sonra yeni çalıcı kalınan yerden başlar. */
  seek(position: number): void;
  setRate(rate: number): void;
  /** Sesi bırakır. Bundan sonra olay gelmez. */
  dispose(): void;
}

/** Çalıcıyı kuran işlev. İlk dokunuşta çağrılır; ses önceden indirilmez. */
export type CreateAudio = (source: AudioSource, emit: (event: AudioAdapterEvent) => void) => AudioAdapter;

/** Native'de uygulamanın video katmanı: sesin çalıcısı ile aynı komutlar, bir de görüntünün kendisi. */
export interface VideoAdapter extends AudioAdapter {
  /** Görüntüyü çizen bileşen. Bulunduğu kutuyu doldurur, kendi kontrollerini göstermez. */
  view: ReactNode;
  setMuted(muted: boolean): void;
  /** Cihazın tam ekran oynatıcısını açar. Verilmezse buton görünmez. */
  fullScreen?: (() => void) | undefined;
}

/** Video katmanını kuran işlev. İlk dokunuşta çağrılır; video önceden indirilmez. */
export type CreateVideo = (source: VideoSource, emit: (event: AudioAdapterEvent) => void) => VideoAdapter;

/** Sesin hâli. */
export type AudioPhase = 'idle' | 'loading' | 'playing' | 'paused' | 'ended' | 'error';

/** Çalıcının durumu. */
export interface AudioPlayerState {
  phase: AudioPhase;
  /** Bulunduğu saniye. */
  position: number;
  /** Toplam saniye; daha bilinmiyorsa `null`. */
  duration: number | null;
  rate: number;
}

/** Çalıcıda olabilecekler: dokunuşlar ve çalıcının bildirdikleri. `reset`: başka bir ses geldi. */
export type AudioPlayerEvent =
  | { type: 'play' }
  | { type: 'pause' }
  | { type: 'reset' }
  | { type: 'seek'; position: number }
  | { type: 'rate'; rate: number }
  | AudioAdapterEvent;

/** Seçilebilecek hızlar. İlki yavaş dinlemedir. */
export const audioRates = [0.75, 1, 1.25] as const;

/** Ses geliyor ya da gelmek üzere mi? Efektler bu sürede susar. */
export function isAudioBusy(phase: AudioPhase): boolean {
  return phase === 'loading' || phase === 'playing';
}

/** Hızı kelimenin anlaşılır kaldığı aralığa çeker: 0,5 ile 2 arası. */
export function clampRate(rate: number): number {
  return Number.isFinite(rate) ? Math.min(2, Math.max(0.5, rate)) : 1;
}

/** Tek sesin çalınması. */
export function audioPlayer(rate = 1): MachineSpec<AudioPlayerState, AudioPlayerEvent> {
  return {
    initial: { phase: 'idle', position: 0, duration: null, rate: clampRate(rate) },
    reduce(state, event) {
      switch (event.type) {
        case 'play':
          if (isAudioBusy(state.phase)) return state;
          return { ...state, phase: 'loading', position: state.phase === 'ended' ? 0 : state.position };
        case 'pause':
          return isAudioBusy(state.phase) ? { ...state, phase: 'paused' } : state;
        case 'reset':
          return { phase: 'idle', position: 0, duration: null, rate: state.rate };
        case 'seek': {
          const position = Math.min(state.duration ?? Number.POSITIVE_INFINITY, Math.max(0, event.position));
          if (!Number.isFinite(position)) return state;
          return { ...state, position, phase: state.phase === 'ended' ? 'paused' : state.phase };
        }
        case 'rate': {
          const next = clampRate(event.rate);
          return next === state.rate ? state : { ...state, rate: next };
        }
        case 'ready':
          return Number.isFinite(event.duration) && event.duration > 0 ? { ...state, duration: event.duration } : state;
        case 'playing':
          // Çocuk bu arada durdurduysa geç gelen "başladı" haberi sayılmaz.
          return state.phase === 'loading' ? { ...state, phase: 'playing' } : state;
        case 'waiting':
          return state.phase === 'playing' ? { ...state, phase: 'loading' } : state;
        case 'time':
          return state.phase === 'idle' || state.phase === 'ended' || event.position === state.position ? state : { ...state, position: event.position };
        case 'ended':
          return isAudioBusy(state.phase) ? { ...state, phase: 'ended', position: state.duration ?? state.position } : state;
        case 'error':
          return state.phase === 'error' ? state : { ...state, phase: 'error' };
      }
    },
  };
}

/** `useAudioPlayer` ayarları. */
export interface AudioPlayerOptions {
  source: AudioSource;
  createAudio: CreateAudio;
  /** Başlangıç hızı. Sonradan değişirse çalan sese de uygulanır. */
  rate?: number | undefined;
  onPhaseChange?: ((phase: AudioPhase) => void) | undefined;
  /** Sesi bir bileşen değil ekranın kendisi çalıyor (`useAudio`). */
  shared?: boolean | undefined;
  gate?: SoundGate | undefined;
}

/** Tek sesi çalar. Başka bir kelime başlayınca bu durur. */
export function useAudioPlayer(options: AudioPlayerOptions) {
  const { source, createAudio, rate = 1, onPhaseChange, shared, gate = soundGate } = options;
  // `rate`: istenen son hız. Çalıcı aynı dokunuşta kurulursa durumun henüz bilmediği hızı buradan alır.
  const held = useRef<{ adapter: AudioAdapter | null; release: (() => void) | null; rate: number }>({ adapter: null, release: null, rate: clampRate(rate) });
  const create = useLatest(createAudio);
  const [state, send] = useMachine(audioPlayer(rate), (next, previous) => {
    if (!isAudioBusy(next.phase)) {
      held.current.release?.();
      held.current.release = null;
    }
    if (next.phase !== previous.phase) onPhaseChange?.(next.phase);
  });

  useEffect(() => {
    const current = held.current;
    return () => {
      current.adapter?.dispose();
      current.adapter = null;
      send({ type: 'reset' });
    };
  }, [source, send]);
  useEffect(() => {
    held.current.rate = clampRate(rate);
    held.current.adapter?.setRate(held.current.rate);
    send({ type: 'rate', rate });
  }, [rate, send]);

  const pause = () => {
    held.current.adapter?.pause();
    send({ type: 'pause' });
  };
  const play = () => {
    if (isAudioBusy(state.phase)) return;
    const current = held.current;
    current.release = gate.speak(pause, shared);
    // Önce durum değişir; çalıcı "başladı" haberini hemen verirse kaçmaz.
    send({ type: 'play' });
    if (state.phase === 'error') {
      current.adapter?.dispose();
      current.adapter = null;
    }
    if (current.adapter === null) {
      current.adapter = create.current(source, send);
      current.adapter.setRate(current.rate);
      if (state.position > 0) current.adapter.seek(state.position);
    }
    if (state.phase === 'ended') current.adapter.seek(0);
    current.adapter.play();
  };
  return {
    ...state,
    isBusy: isAudioBusy(state.phase),
    play,
    pause,
    toggle: () => (isAudioBusy(state.phase) ? pause() : play()),
    seek: (position: number) => {
      held.current.adapter?.seek(position);
      send({ type: 'seek', position });
    },
    setRate: (next: number) => {
      held.current.rate = clampRate(next);
      held.current.adapter?.setRate(held.current.rate);
      send({ type: 'rate', rate: next });
    },
  };
}

/** Çalıcının ekrana verilen yüzü. Dinle butonu kendi sesini de, `useAudio`'nun sesini de böyle okur. */
export function toSharedAudio({ phase, position, duration, rate, isBusy, play, pause, toggle, seek, setRate }: ReturnType<typeof useAudioPlayer>): SharedAudio {
  return {
    playing: phase === 'playing',
    loading: phase === 'loading',
    failed: phase === 'error',
    position,
    duration,
    rate,
    play,
    pause,
    toggle,
    setRate,
    replay: (speed) => {
      if (speed) setRate(speed === 'slow' ? audioRates[0] : 1);
      if (phase !== 'error') seek(0);
      if (!isBusy) play();
    },
  };
}

/**
 * Çalıcıyı izler: ses başladı mı, bitti mi, gelmedi mi? Durdurma, araya giren başka bir ses ve değişen kaynak da bitti sayılır.
 * Kelime kartında çizim sesle kalkıp iner.
 */
export function useWatchedAudio(createAudio: CreateAudio) {
  const [phase, setPhase] = useState<'quiet' | 'speaking' | 'failed'>('quiet');
  const watched: CreateAudio = (source, emit) => {
    const adapter = createAudio(source, (event) => {
      if (event.type === 'playing') setPhase('speaking');
      else if (event.type === 'ended') setPhase('quiet');
      else if (event.type === 'error') setPhase('failed');
      emit(event);
    });
    // Çalıcı bir sınıf örneği olabilir: kopyalanınca yöntemleri kaybolurdu, her biri kendisine iletilir.
    return {
      play: () => adapter.play(),
      pause: () => {
        setPhase('quiet');
        adapter.pause();
      },
      seek: (position) => adapter.seek(position),
      setRate: (rate) => adapter.setRate(rate),
      dispose: () => {
        setPhase('quiet');
        adapter.dispose();
      },
    };
  };
  return { createAudio: watched, speaking: phase === 'speaking', failed: phase === 'failed' };
}
