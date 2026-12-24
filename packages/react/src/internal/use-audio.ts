import { toSharedAudio, useAudioPlayer, type AudioSource, type SharedAudio } from '@tofygo/core';
import { useTofy } from '../TofyProvider/context.ts';
import { browserAudio } from './audio.ts';

/**
 * Sesi ekranın kendisi çalacaksa. Soru ile çubuktaki "Listen" butonu böylece aynı sesi paylaşır: dönen değer
 * `QuestionHeader`'a `audio`, `AudioButton`'a `source` olarak verilir. Çalıcı `TofyProvider` içindeki `createAudio`'dan gelir.
 */
export function useAudio(source: AudioSource, onEnd?: () => void): SharedAudio {
  const { createAudio = browserAudio } = useTofy();
  return toSharedAudio(useAudioPlayer({ source, createAudio, shared: true, onPhaseChange: (next) => next === 'ended' && onEnd?.() }));
}
