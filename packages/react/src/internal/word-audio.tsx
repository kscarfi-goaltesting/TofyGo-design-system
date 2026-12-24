import { useState } from 'react';
import type { AudioSource, CreateAudio } from '@tofygo/core';
import { AudioButton } from '../AudioButton/AudioButton.tsx';
import { TofyContext, useTofy } from '../TofyProvider/context.ts';
import { browserAudio } from './audio.ts';

/**
 * Kartın kelime sesi. Sesi AudioButton çalar; kart yalnızca ne zaman başlayıp bittiğini izler ki çizim onunla kalkıp insin.
 * Araya giren başka bir kelime, durdurma ve hata da ses bitti sayılır.
 */
export function useWordAudio(source: AudioSource | undefined) {
  const { createAudio = browserAudio } = useTofy();
  const [phase, setPhase] = useState<'quiet' | 'speaking' | 'failed'>('quiet');
  const watched: CreateAudio = (from, emit) => {
    const adapter = createAudio(from, (event) => {
      if (event.type === 'playing') setPhase('speaking');
      else if (event.type === 'ended') setPhase('quiet');
      else if (event.type === 'error') setPhase('failed');
      emit(event);
    });
    return {
      ...adapter,
      pause: () => {
        setPhase('quiet');
        adapter.pause();
      },
    };
  };
  return { source, createAudio: watched, has: source !== undefined, speaking: phase === 'speaking', failed: phase === 'failed' };
}

export interface ListenButtonProps {
  audio: ReturnType<typeof useWordAudio>;
  text: string;
  /** Kelimeyi söylemeyen ad: harf dizerken kelime butonun adından öğrenilmez. */
  label?: string | undefined;
}

/** Kelime kartlarındaki dinle butonu. Kartın dokunma alanının üstünde ayrı bir butondur. */
export function ListenButton({ audio, text, label }: ListenButtonProps) {
  const tofy = useTofy();
  return (
    <TofyContext value={{ ...tofy, createAudio: audio.createAudio }}>
      <AudioButton text={text} label={label} source={audio.source} size="md" />
    </TofyContext>
  );
}
