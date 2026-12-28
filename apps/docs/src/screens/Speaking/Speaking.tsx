import { useState } from 'react';
import { FeedbackBar, Grid, LessonProgress, QuestionHeader, SafeAreaScreen, ScreenTransition, SpeakButton, Stack, useAtLeast, useAudio, useSpeech, useSpokenPart, WordCard, type AudioSource, type CreateSpeech, type WordName } from '@ds/ui';

export interface SpeakingWord {
  id: string;
  text: string;
  picture: WordName;
  /** Web'de adres, telefonda `require('./umbrella.mp3')`. */
  audio: AudioSource;
  /** Kelime ikinci kez duyulmayınca kartta bu parçalara ayrılır. */
  parts: string[];
  /** Her parçanın kayıttaki süresi, saniye. Verilmezse kayıt harf sayısına bölünür. */
  partSeconds?: number[];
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
  // Kelime üstte, mikrofon başparmağın yanında durur. Geniş ekranda ve yatay telefonda yan yanadırlar: aralarında karakter dinler.
  const tall = useAtLeast('md', 'height');
  const roomy = useAtLeast('md');
  const wide = useAtLeast('lg');
  const centered = roomy && tall;
  const beside = roomy && (wide || !tall);
  const landscape = beside && !tall;
  const stacked = centered && !beside;
  // Kısa telefonda çizim ve aralar küçülür: mikrofon ve yardımın yeri kaydırmadan ekrandadır.
  const high = useAtLeast('lg', 'height');
  const gap = centered && beside ? 'lg' : high ? 'md' : 'sm';
  const sample = useAudio(word.audio);
  const speech = useSpeech({ createSpeech, resetKey: word.id });
  const heard = speech.phase === 'heard';
  // İkinci kez duyulmayınca kelime kartta parçalarına ayrılır. Yavaş ses hangisindeyse o parlar.
  const parts = speech.misses >= 2 ? word.parts : undefined;
  const spokenPart = useSpokenPart(sample, parts, word.partSeconds);

  const next = () => (index === words.length - 1 ? onDone() : setIndex(index + 1));

  const header = (
    <QuestionHeader audio={sample} position={`Word ${index + 1} of ${words.length}`}>
      Listen, then say it.
    </QuestionHeader>
  );

  return (
    <SafeAreaScreen
      width={beside ? 'wide' : 'default'}
      scroll
      footer={<FeedbackBar kind={heard ? 'correct' : null} title={`That’s “${word.text}”!`} onAction={next} keepSpace={centered} />}
    >
      <LessonProgress value={index + (heard ? 1 : 0)} total={words.length} onClose={onClose} />
      <ScreenTransition screenKey={word.id}>
        <Stack grow justify={centered ? 'center' : 'start'} gap={gap}>
          {!landscape && <Stack align={centered ? 'center' : 'stretch'}>{header}</Stack>}
          <Grid maxColumns={beside ? 2 : 1} itemWidth={tall ? 'lg' : 'sm'} gap={centered ? '2xl' : landscape ? 'md' : gap}>
            <Stack align={landscape ? 'start' : beside ? 'end' : 'center'}>
              {/* Yatay telefonda mikrofonun üstü boş kalsın: başlık kartın sütunundadır. */}
              {landscape && header}
              <WordCard size={centered || high ? 'lg' : 'md'} text={word.text} word={word.picture} parts={parts} spokenPart={spokenPart} />
            </Stack>
            {/* Yan yanayken sözün alt kenarı kartınkiyle bir hizadadır. Tablette kartın altında, boş bir satır karakterin başına yer açar. */}
            <Stack align="center" justify="end" gap="lg">
              {stacked && <Stack>{null}</Stack>}
              <SpeakButton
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
