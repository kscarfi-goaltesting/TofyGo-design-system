import { useEffect, useEffectEvent } from 'react';
import { AnswerGroup, FeedbackBar, hasScene, LessonProgress, QuestionHeader, SafeAreaScreen, SceneCard, Stack, useAnswerFlow, useAtLeast, useAudio, type AudioSource, type CityName, type NeighbourName, type WordName } from '@ds/ui';

export interface AnswerProps {
  title: string;
  audio: AudioSource;
  /** Sorunun geçtiği şehir. Marka o şehrin sahnesini çizmemişse ekran düz açılır. */
  city: CityName;
  /** Soruyu soran komşu. Elindeki ve başındaki, şıklardan biri olmasın. */
  speaker?: NeighbourName;
  options: { value: WordName; label: string }[];
  answer: WordName;
  /** Verilirse ekran bu şıkka basılmış olarak açılır. Belge iki anı böyle yan yana gösterir. */
  start?: WordName;
  /** Görevdeki yeri: `done` biten soru sayısıdır. */
  progress: { done: number; total: number };
  onNext: () => void;
  onClose: () => void;
}

/** Cevap anı. Sıra değişmez: önce renk, sonra işaret ve cümle, en son Tofy. Sahne de şıklar da yerinden oynamaz. */
export function Answer({ title, audio, city, speaker, options, answer, start, progress, onNext, onClose }: AnswerProps) {
  const talk = useAudio(audio);
  const flow = useAnswerFlow({ answer, hasHint: false });
  const tall = useAtLeast('md', 'height');
  const high = useAtLeast('lg', 'height');
  // Tablette her şey ekranın ortasında durur. Daha geniş ekranda sahne solda, soru ile şıkları sağdadır.
  const roomy = useAtLeast('md');
  const centered = roomy && tall;
  const wide = useAtLeast('lg') && tall;
  // Dört şıkla birlikte sığmadığı ekranda sahne çekilir, dinle butonu sorunun yanına geçer.
  const scene = hasScene(city) && tall && (high || wide);
  const beside = wide && scene;
  // Dikey telefonda sahne butonun boyuna iner, kalan yer çizimli şıklarındır.
  const phone = !roomy;
  const choose = useEffectEvent(() => start && flow.choose(start));
  useEffect(() => {
    choose();
  }, [start]);

  const next = () => {
    if (flow.isFinished) return onNext();
    talk.replay();
    flow.proceed();
  };

  return (
    <SafeAreaScreen width={beside || !tall ? 'wide' : 'default'} scroll footer={<FeedbackBar kind={flow.feedback} playKey={flow.attempts} onAction={next} keepSpace />}>
      <LessonProgress value={progress.done + (flow.isFinished ? 1 : 0)} total={progress.total} onClose={onClose} />
      <Stack grow justify={centered ? 'center' : 'start'}>
        <Stack direction={beside ? 'horizontal' : 'vertical'} gap={beside ? 'xl' : phone ? 'sm' : 'md'} grow={phone}>
          {scene && (
            <Stack grow={beside}>
              <SceneCard city={city} speaker={speaker} audio={talk} size={phone ? 'fill' : wide ? 'lg' : 'md'} />
            </Stack>
          )}
          {/* Yatay telefonda soru solda, şıklar sağdadır. */}
          <Stack direction={roomy && !tall ? 'horizontal' : 'vertical'} align={roomy && !tall ? 'start' : 'stretch'} gap={phone ? 'sm' : 'md'} grow={beside || phone}>
            <Stack grow={roomy && !tall}>
              <QuestionHeader audio={scene ? undefined : talk}>{title}</QuestionHeader>
            </Stack>
            <Stack grow={!centered}>
              <AnswerGroup label={title} layout="grid" size={phone ? 'fill' : tall ? 'xl' : 'lg'} options={options.map((option) => ({ ...option, word: option.value }))} flow={flow} />
            </Stack>
          </Stack>
        </Stack>
      </Stack>
    </SafeAreaScreen>
  );
}
