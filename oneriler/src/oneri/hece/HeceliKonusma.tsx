import { useState } from 'react';
import { speechHelp, toSharedAudio, useAudioPlayer, type CreateAudio } from '@ds/core';
import { FeedbackBar, Grid, LessonProgress, QuestionHeader, SafeAreaScreen, ScreenTransition, SpeakButton, Stack, useAtLeast, useSpeech } from '@ds/ui';
import type { SpeakingProps } from '@ekranlar/Speaking/Speaking.tsx';
import { HeceliKart } from './HeceliKart.tsx';

/** Sesin bu anında duyulan parça. Ses listesi parçaların süresini vermiyor: örnekte süre harf sayısıyla bölünür. */
function partAt(parts: string[], share: number): number | null {
  const letters = parts.join('').length;
  let end = 0;
  const index = parts.findIndex((part) => share < (end += part.length / letters));
  return index < 0 ? null : index;
}

/** Konuşma ekranının kopyası. Değişen tek yer: heceler mikrofonun altında değil, kartta kelimenin yerindedir. */
export function HeceliKonusma({ words, createSpeech, createAudio, onDone, onClose }: SpeakingProps & { createAudio: CreateAudio }) {
  const [index, setIndex] = useState(0);
  const word = words[index]!;
  const tall = useAtLeast('md', 'height');
  const roomy = useAtLeast('md');
  const wide = useAtLeast('lg');
  const centered = roomy && tall;
  const beside = roomy && (wide || !tall);
  const high = useAtLeast('lg', 'height');
  const player = useAudioPlayer({ source: word.audio, createAudio, shared: true });
  const sample = toSharedAudio(player);
  const speech = useSpeech({ createSpeech, resetKey: word.id });
  const heard = speech.phase === 'heard';
  const split = !heard && ['slow', 'other-way'].includes(speechHelp(speech.misses));

  const next = () => (index === words.length - 1 ? onDone() : setIndex(index + 1));

  return (
    <SafeAreaScreen
      emblem={beside ? 'bottom-left' : 'top-right'}
      width={beside ? 'wide' : 'default'}
      scroll
      footer={<FeedbackBar kind={heard ? 'correct' : null} title={`That’s “${word.text}”!`} onAction={next} keepSpace={centered} />}
    >
      <LessonProgress value={index + (heard ? 1 : 0)} total={words.length} onClose={onClose} />
      <ScreenTransition screenKey={word.id}>
        <Stack gap={centered ? 'lg' : high ? 'md' : 'sm'} grow justify={centered ? 'center' : 'start'}>
          <QuestionHeader audio={sample} position={`Word ${index + 1} of ${words.length}`}>
            Listen, then say it.
          </QuestionHeader>
          <Grid maxColumns={beside ? 2 : 1} itemWidth={tall ? 'lg' : 'sm'} gap={centered ? 'xl' : high || beside ? 'md' : 'sm'}>
            <Stack align={beside ? 'stretch' : 'center'} justify="center">
              <HeceliKart
                size={centered || high ? 'lg' : 'md'}
                text={word.text}
                word={word.picture}
                parts={word.parts}
                split={split}
                current={split && sample.playing ? partAt(word.parts, player.position / (player.duration || 1)) : null}
              />
            </Stack>
            <Stack align="center" justify="center">
              <SpeakButton
                className="on-hece__mikrofon"
                text={word.text}
                phase={speech.phase}
                misses={speech.misses}
                level={speech.level}
                size={tall ? 'xl' : 'lg'}
                onSample={sample.replay}
                onStart={speech.start}
                onStop={speech.stop}
                onSkip={next}
              />
            </Stack>
          </Grid>
        </Stack>
      </ScreenTransition>
    </SafeAreaScreen>
  );
}
