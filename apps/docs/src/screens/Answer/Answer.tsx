import { useEffect, useEffectEvent } from 'react';
import { CloseIcon } from '@tofygo/icons';
import { AnswerGroup, commonTexts, FeedbackBar, IconButton, LessonProgress, QuestionHeader, SafeAreaScreen, Stack, useAnswerFlow, useAtLeast, useAudio, useMessages, type AudioSource, type WordName } from '@tofygo/ui';

export interface AnswerProps {
  title: string;
  audio: AudioSource;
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
  const flow = useAnswerFlow({ answer, hasHint: false });
  const tall = useAtLeast('md', 'height');
  const { close } = useMessages(commonTexts);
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
    <SafeAreaScreen paw="bottom-right" scroll footer={<FeedbackBar kind={flow.feedback} playKey={flow.attempts} onAction={next} />}>
      <Stack direction="horizontal" gap="sm">
        <IconButton icon={CloseIcon} label={close} onPress={onClose} />
        <Stack grow>
          <LessonProgress value={progress.done + (flow.isFinished ? 1 : 0)} total={progress.total} />
        </Stack>
      </Stack>
      <Stack gap="md" grow>
        <QuestionHeader audio={talk}>{title}</QuestionHeader>
        <AnswerGroup label={title} layout="grid" size={tall ? 'xl' : 'lg'} options={options.map((option) => ({ ...option, word: option.value }))} flow={flow} />
      </Stack>
    </SafeAreaScreen>
  );
}
