import { useState } from 'react';
import { AnswerGroup, Celebration, FeedbackBar, Grid, HintButton, LessonProgress, QuestionHeader, SafeAreaScreen, ScreenTransition, Stack, useAnswerFlow, useAtLeast, useAudio, type AudioSource, type CityName } from '@ds/ui';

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
  // Tablette soru ile şıklar ekranın ortasında durur. Daha geniş ekranda soru solda, şıklar sağdadır.
  const centered = useAtLeast('md') && tall;
  const wide = useAtLeast('lg') && tall;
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

  const header = (
    <QuestionHeader audio={talk} position={{ value: index + 1, total: questions.length }}>
      {question.title}
    </QuestionHeader>
  );
  const answers = <AnswerGroup label={question.title} options={question.options} flow={flow} size={tall ? 'xl' : 'lg'} />;
  const hint = hinting && <HintButton hint={question.hint} defaultOpen />;

  return (
    <SafeAreaScreen
      emblem={wide ? 'bottom-left' : 'bottom-right'}
      city={tall && !hinting ? city : undefined}
      width={wide ? 'wide' : 'default'}
      scroll
      footer={<FeedbackBar kind={flow.feedback} playKey={flow.attempts} onAction={next} keepSpace={centered} />}
    >
      <LessonProgress value={index + (flow.isFinished ? 1 : 0)} total={questions.length} onClose={onClose} />
      <ScreenTransition screenKey={question.id}>
        <Stack gap="md" grow justify={centered ? 'center' : 'start'}>
          {wide ? (
            <Grid maxColumns={2} itemWidth="lg" gap="xl">
              <Stack gap="md">
                {header}
                {hint}
              </Stack>
              {/* Kendi boyunda ve ortada durur: solda ipucu açılınca şıklar ne uzar ne yer değiştirir. */}
              <Stack justify="center">{answers}</Stack>
            </Grid>
          ) : (
            <>
              {header}
              {answers}
              {hint}
            </>
          )}
        </Stack>
      </ScreenTransition>
    </SafeAreaScreen>
  );
}
