import { useState } from 'react';
import { CloseIcon } from '@tofygo/icons';
import { AnswerGroup, Celebration, commonTexts, FeedbackBar, HintButton, IconButton, LessonProgress, QuestionHeader, SafeAreaScreen, ScreenTransition, Stack, useAnswerFlow, useAtLeast, useAudio, useMessages, type AudioSource, type CityName } from '@tofygo/ui';

export interface TalkQuestion {
  id: string;
  title: string;
  /** Web'de adres, telefonda `require('./talk.mp3')`. */
  audio: AudioSource;
  options: { value: string; label: string }[];
  answer: string;
  /** Nereye bakılacağını söyler, cevabı söylemez. */
  hint: string;
}

export interface QuestionProps {
  questions: TalkQuestion[];
  /** Dersin geçtiği şehir. Dev izin parmaklarından görünür. */
  city: CityName;
  onClose: () => void;
}

/** Dinleme görevi. Yanlışta önce yeniden dinlenir, sonra ipucu gelir, en son cevap gösterilir. */
export function Question({ questions, city, onClose }: QuestionProps) {
  const [index, setIndex] = useState(0);
  const [firstTries, setFirstTries] = useState(0);
  // Yer varken şıklar büyür ve dev izin parmakları pencere olur. Yatay telefonda iz düz kalır.
  const tall = useAtLeast('md', 'height');
  // Hazır sözler sağlayıcının dilinde gelir.
  const { close } = useMessages(commonTexts);
  const question = questions[Math.min(index, questions.length - 1)]!;
  const talk = useAudio(question.audio);
  const flow = useAnswerFlow({
    questionId: question.id,
    answer: question.answer,
    onResult: (attempts, correct) => correct && attempts === 1 && setFirstTries(firstTries + 1),
  });

  // İpucu ikinci denemeden sonra gelir, çocuk denerken durur. Çubuk açılınca gider: ekranda tek Tofy kalır.
  const hinting = flow.isHintReady && !flow.feedback;

  if (index === questions.length) {
    const stars = (1 + Math.floor((3 * firstTries) / questions.length)) as 1 | 2 | 3 | 4;
    return <Celebration kind="task" title="Task done!" stars={stars} ink={2} actionLabel="Go on" onAction={onClose} />;
  }

  const next = () => {
    if (flow.isFinished) return setIndex(index + 1);
    // "Listen" sesi baştan çalar. "Show a hint" ise çubuğu kapatır, yerine ipucu gelir.
    if (flow.feedback === 'not-yet') talk.replay();
    flow.proceed();
  };

  return (
    <SafeAreaScreen paw="bottom-right" city={tall && !hinting ? city : undefined} scroll footer={<FeedbackBar kind={flow.feedback} playKey={flow.attempts} onAction={next} />}>
      <Stack direction="horizontal" gap="sm">
        <IconButton icon={CloseIcon} label={close} onPress={onClose} />
        <Stack grow>
          <LessonProgress value={index + (flow.isFinished ? 1 : 0)} total={questions.length} />
        </Stack>
      </Stack>
      <ScreenTransition screenKey={question.id}>
        <Stack gap="md" grow>
          <QuestionHeader audio={talk} position={`Question ${index + 1} of ${questions.length}`}>
            {question.title}
          </QuestionHeader>
          <AnswerGroup label={question.title} options={question.options} flow={flow} size={tall ? 'xl' : 'lg'} />
          {hinting && <HintButton hint={question.hint} defaultOpen />}
        </Stack>
      </ScreenTransition>
    </SafeAreaScreen>
  );
}
