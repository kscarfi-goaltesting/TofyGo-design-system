import { useState } from 'react';
import { FeedbackBar, Grid, LessonProgress, QuestionHeader, SafeAreaScreen, ScreenTransition, SpeakButton, Stack, useAtLeast, useAudio, useSpeech, WordCard, type AudioSource, type CreateSpeech, type WordName } from '@ds/ui';

export interface SpeakingWord {
  id: string;
  text: string;
  picture: WordName;
  /** Web'de adres, telefonda `require('./umbrella.mp3')`. */
  audio: AudioSource;
  /** Kelime ikinci kez duyulmayınca bu parçalarla söylenir. */
  parts: string[];
}

export interface SpeakingProps {
  words: SpeakingWord[];
  /** Uygulamanın dinleyicisi. İzin ancak çocuk mikrofona basınca istenir. */
  createSpeech: CreateSpeech;
  onDone: () => void;
  onClose: () => void;
}

/** Konuşma görevi. Duyulmayan söz yanlış değildir: örnek yeniden çalar, sonra kelime parçalanır, sonra başka bir yol önerilir. */
export function Speaking({ words, createSpeech, onDone, onClose }: SpeakingProps) {
  const [index, setIndex] = useState(0);
  const word = words[index]!;
  // Kelime üstte, mikrofon başparmağın yanında durur. Geniş ekranda ve yatay telefonda yan yanadırlar.
  const tall = useAtLeast('md', 'height');
  const roomy = useAtLeast('md');
  const wide = useAtLeast('lg');
  const centered = roomy && tall;
  const beside = roomy && (wide || !tall);
  // Kısa telefonda çizim ve aralar küçülür: mikrofon ve yardımın yeri kaydırmadan ekrandadır.
  const high = useAtLeast('lg', 'height');
  const sample = useAudio(word.audio);
  const speech = useSpeech({ createSpeech, resetKey: word.id });
  const heard = speech.phase === 'heard';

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
              <WordCard size={centered || high ? 'lg' : 'md'} text={word.text} word={word.picture} />
            </Stack>
            <Stack align="center" justify="center">
              <SpeakButton
                text={word.text}
                parts={word.parts}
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
