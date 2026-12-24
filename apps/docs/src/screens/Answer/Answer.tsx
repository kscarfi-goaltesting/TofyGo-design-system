import { useEffect, useEffectEvent } from 'react';
import { CloseIcon } from '@tofygo/icons';
import { AnswerGroup, FeedbackBar, IconButton, LessonProgress, QuestionHeader, SafeAreaScreen, Stack, useAnswerFlow, useAtLeast, useAudio, type WordName } from '@tofygo/ui';

export interface AnswerProps {
  title: string;
  audio: string;
  options: { value: WordName; label: string }[];
  answer: WordName;
  /** Verilirse ekran bu şıkka basılmış olarak açılır. Belge iki anı böyle yan yana gösterir. */
  start?: WordName;
  /** Görevdeki yeri: `done` biten soru sayısıdır. */
  progress: { done: number; total: number };
  onNext: () => void;
  onClose: () => void;
}

/** Cevap anı. Sıra değişmez: önce renk, sonra işaret ve cümle, en son Tofy. Şıklar yerinden oynamaz. */
export function Answer({ title, audio, options, answer, start, progress, onNext, onClose }: AnswerProps) {
  const talk = useAudio(audio);
  const flow = useAnswerFlow({ answer });
  const wide = useAtLeast('lg');
  const choose = useEffectEvent(() => start && flow.choose(start));
  useEffect(() => {
    choose();
  }, [start]);

  const next = () => {
    if (flow.isFinished) return onNext();
    flow.proceed();
    talk.play();
  };

  return (
    <SafeAreaScreen paw="bottom-right" scroll footer={<FeedbackBar kind={flow.feedback} playKey={flow.attempts} onAction={next} />}>
      <Stack direction="horizontal" gap="sm">
        <IconButton icon={CloseIcon} label="Close" onPress={onClose} />
        <Stack grow>
          <LessonProgress value={progress.done + (flow.isFinished ? 1 : 0)} total={progress.total} />
        </Stack>
      </Stack>
      <Stack gap="md" justify={wide ? 'center' : 'start'} grow>
        <QuestionHeader onListen={talk.toggle} playing={talk.playing}>
          {title}
        </QuestionHeader>
        <AnswerGroup label={title} layout="grid" size={wide ? 'xl' : 'lg'} options={options.map((option) => ({ ...option, word: option.value }))} flow={flow} />
      </Stack>
    </SafeAreaScreen>
  );
}
