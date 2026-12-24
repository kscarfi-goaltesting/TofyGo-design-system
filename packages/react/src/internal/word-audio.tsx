import { useWatchedAudio, type AudioSource } from '@tofygo/core';
import { AudioButton } from '../AudioButton/AudioButton.tsx';
import { TofyContext, useTofy } from '../TofyProvider/context.ts';
import { browserAudio } from './audio.ts';

/** Kartın kelime sesi. Sesi AudioButton çalar; kart yalnızca ne zaman başlayıp bittiğini izler ki çizim onunla kalkıp insin. */
export function useWordAudio(source: AudioSource | undefined) {
  const { createAudio = browserAudio } = useTofy();
  return { source, has: source !== undefined, ...useWatchedAudio(createAudio) };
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
