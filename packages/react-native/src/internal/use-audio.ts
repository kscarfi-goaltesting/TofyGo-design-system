import { useAudioPlayer, type AudioSource } from '@tofygo/core';
import { useTofy } from '../TofyProvider/context.ts';
import { missingAudio } from './audio.ts';

/**
 * Sesi ekranın kendisi çalacaksa. Soru ile çubuktaki "Listen" butonu böylece aynı sesi paylaşır.
 * Çalıcı `TofyProvider` içindeki `createAudio`'dan gelir.
 */
export function useAudio(source: AudioSource, onEnd?: () => void) {
  const { createAudio = missingAudio } = useTofy();
  const { phase, play, pause, toggle } = useAudioPlayer({ source, createAudio, onPhaseChange: (next) => next === 'ended' && onEnd?.() });
  return { playing: phase === 'playing', loading: phase === 'loading', failed: phase === 'error', play, pause, toggle };
}
