import { useState, type CSSProperties } from 'react';
import { usePresence } from '@ds/core';
import { characterMotions } from '@ds/motion';
import { CharacterStage, FeedbackBar, Grid, LessonProgress, QuestionHeader, SafeAreaScreen, ScreenTransition, SpeakButton, Stack, useAtLeast, useAudio, useSpeech, WordCard } from '@ds/ui';
import type { SpeakingProps } from '@ekranlar/Speaking/Speaking.tsx';

/** Tofy'nin sönmesi, `motion.state`. Çubuktaki Tofy ancak bundan sonra gelir: iki Tofy aynı anda görünmez. */
const leaves = 100;
const { top, end, bottom, start } = characterMotions.listen.trim;
/** Çizimin saydam payı: ayaklar mikrofonun hizasına basar, pati halkaya değmez. */
const trim = { '--_top': top, '--_end': end, '--_bottom': bottom, '--_start': start } as CSSProperties;

/** Konuşma ekranının kopyası. Değişen tek yer: mikrofon açıkken solunda Tofy dinler. */
export function DinleyenKonusma({ words, createSpeech, onDone, onClose }: SpeakingProps) {
  const [index, setIndex] = useState(0);
  const word = words[index]!;
  const tall = useAtLeast('md', 'height');
  const roomy = useAtLeast('md');
  const wide = useAtLeast('lg');
  const centered = roomy && tall;
  const beside = roomy && (wide || !tall);
  const high = useAtLeast('lg', 'height');
  const sample = useAudio(word.audio);
  const speech = useSpeech({ createSpeech, resetKey: word.id });
  const heard = speech.phase === 'heard';
  const tofy = usePresence(speech.isBusy, leaves);

  const next = () => (index === words.length - 1 ? onDone() : setIndex(index + 1));

  return (
    <SafeAreaScreen
      emblem={beside ? 'bottom-left' : 'top-right'}
      width={beside ? 'wide' : 'default'}
      scroll
      footer={<FeedbackBar kind={heard && !tofy.isMounted ? 'correct' : null} title={`That’s “${word.text}”!`} onAction={next} keepSpace={centered} />}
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
              <div className="on-dinleyen__mikrofon" data-size={tall ? 'xl' : 'lg'} data-roomy={centered || undefined}>
                {tofy.isMounted && (
                  <span className="on-dinleyen__tofy" data-phase={tofy.phase} style={trim}>
                    <CharacterStage motion="listen" size="md" alt="" />
                  </span>
                )}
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
              </div>
            </Stack>
          </Grid>
        </Stack>
      </ScreenTransition>
    </SafeAreaScreen>
  );
}
