import { useEffect, useEffectEvent } from 'react';
import { AnswerGroup, FeedbackBar, QuestionHeader, SafeAreaScreen, useAnswerFlow, useAudio, type WordName } from '@tofygo/ui';

export interface AnswerProps {
  title: string;
  audio: string;
  options: { value: WordName; label: string }[];
  answer: WordName;
  /** Verilirse ekran bu şıkka basılmış olarak açılır. Belge iki anı böyle yan yana gösterir. */
  start?: WordName;
  onNext: () => void;
}

/** Cevap anı. Sıra değişmez: önce renk, sonra işaret ve cümle, en son Tofy. Şıklar yerinden oynamaz. */
export function Answer({ title, audio, options, answer, start, onNext }: AnswerProps) {
  const talk = useAudio(audio);
  const flow = useAnswerFlow({ answer });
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
    <SafeAreaScreen scroll footer={<FeedbackBar kind={flow.feedback} playKey={flow.attempts} onAction={next} />}>
      <QuestionHeader onListen={talk.toggle} playing={talk.playing}>
        {title}
      </QuestionHeader>
      <AnswerGroup label={title} layout="grid" options={options.map((option) => ({ ...option, word: option.value }))} flow={flow} />
    </SafeAreaScreen>
  );
}
