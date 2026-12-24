import { useState } from 'react';
import { CloseIcon } from '@tofygo/icons';
import { AnswerGroup, Celebration, FeedbackBar, HintButton, IconButton, LessonProgress, QuestionHeader, SafeAreaScreen, ScreenTransition, Stack, useAnswerFlow, useAtLeast, useAudio } from '@tofygo/ui';

export interface TalkQuestion {
  id: string;
  title: string;
  audio: string;
  options: { value: string; label: string }[];
  answer: string;
  /** Nereye bakılacağını söyler, cevabı söylemez. */
  hint: string;
}

export interface QuestionProps {
  questions: TalkQuestion[];
  onClose: () => void;
}

/** Dinleme görevi. Yanlışta önce yeniden dinlenir, sonra ipucu gelir, en son cevap gösterilir. */
export function Question({ questions, onClose }: QuestionProps) {
  const [index, setIndex] = useState(0);
  const [firstTries, setFirstTries] = useState(0);
  const [hintOpen, setHintOpen] = useState(false);
  const wide = useAtLeast('lg');
  const question = questions[Math.min(index, questions.length - 1)]!;
  const talk = useAudio(question.audio);
  const flow = useAnswerFlow({
    questionId: question.id,
    answer: question.answer,
    onResult: (attempts, correct) => correct && attempts === 1 && setFirstTries(firstTries + 1),
  });

  if (index === questions.length) {
    const stars = (1 + Math.floor((3 * firstTries) / questions.length)) as 1 | 2 | 3 | 4;
    return <Celebration kind="task" title="Task done!" stars={stars} ink={2} actionLabel="Go on" onAction={onClose} />;
  }

  const next = () => {
    // Çubuktaki Tofy giderken ipucundaki gelmez: ipucu istenince yeniden açılır.
    setHintOpen(false);
    if (flow.isFinished) return setIndex(index + 1);
    // "Henüz değil" ve ipucu soruya döner: önce ses yeniden çalar.
    flow.proceed();
    talk.play();
  };

  return (
    <SafeAreaScreen paw="bottom-right" scroll footer={<FeedbackBar kind={flow.feedback} playKey={flow.attempts} message={flow.feedback === 'hint' ? question.hint : undefined} onAction={next} />}>
      <Stack direction="horizontal" gap="sm">
        <IconButton icon={CloseIcon} label="Close" onPress={onClose} />
        <Stack grow>
          <LessonProgress value={index + (flow.isFinished ? 1 : 0)} total={questions.length} />
        </Stack>
      </Stack>
      <ScreenTransition screenKey={question.id}>
        <Stack gap="md" justify={wide ? 'center' : 'start'} grow>
          <QuestionHeader onListen={talk.toggle} playing={talk.playing} position={`Question ${index + 1} of ${questions.length}`}>
            {question.title}
          </QuestionHeader>
          <AnswerGroup label={question.title} options={question.options} flow={flow} size={wide ? 'xl' : 'lg'} />
          {/* Cevap gelince ipucu kapanır: ekranda tek Tofy kalır. */}
          <HintButton hint={question.hint} open={hintOpen && !flow.feedback} onOpenChange={setHintOpen} disabled={flow.isFinished} />
        </Stack>
      </ScreenTransition>
    </SafeAreaScreen>
  );
}
