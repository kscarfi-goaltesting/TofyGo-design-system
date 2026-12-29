import { useState } from 'react';
import { AnswerGroup, Celebration, FeedbackBar, Grid, hasScene, HintButton, LessonProgress, QuestionHeader, SafeAreaScreen, SceneCard, ScreenTransition, Stack, useAnswerFlow, useAtLeast, useAudio, type AudioSource, type CityName, type NeighbourName } from '@ds/ui';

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
  /** Konuşmanın geçtiği şehir. Marka o şehrin sahnesini çizmemişse ekran düz açılır. */
  city: CityName;
  /** Konuşan komşu. Elindeki ve başındaki, sorulardan birinin cevabı olmasın. */
  speaker?: NeighbourName;
  onClose: () => void;
}

/** Dinleme görevi. Yanlışta önce yeniden dinlenir, sonra ipucu gelir, en son cevap gösterilir. */
export function Question({ questions, city, speaker, onClose }: QuestionProps) {
  const [index, setIndex] = useState(0);
  const [firstTries, setFirstTries] = useState(0);
  const tall = useAtLeast('md', 'height');
  const high = useAtLeast('lg', 'height');
  // Tablette her şey ekranın ortasında durur. Daha geniş ekranda sahne solda, soru ile şıkları sağdadır.
  const roomy = useAtLeast('md');
  const centered = roomy && tall;
  const wide = useAtLeast('lg') && tall;
  // Dikey telefonda sahne sorudan ve şıklardan kalan yeri alır.
  const phone = !roomy;
  const question = questions[Math.min(index, questions.length - 1)]!;
  // Sahne, şıklar ekranda kaldıkça görünür: yatay telefonda ve kısa pencerede dinle butonu sorunun yanına geçer.
  const few = question.options.length <= 3;
  const scene = hasScene(city) && tall && (high || wide || (phone && few));
  const beside = wide && scene;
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

  const hint = hinting && <HintButton hint={question.hint} defaultOpen />;

  return (
    <SafeAreaScreen width={beside || !tall ? 'wide' : 'default'} scroll footer={<FeedbackBar kind={flow.feedback} playKey={flow.attempts} onAction={next} keepSpace={centered || !hinting} />}>
      <LessonProgress value={index + (flow.isFinished ? 1 : 0)} total={questions.length} onClose={onClose} />
      <Stack grow justify={centered ? 'center' : 'start'}>
        <Stack direction={beside ? 'horizontal' : 'vertical'} gap={beside ? 'xl' : phone ? 'sm' : 'md'} grow={phone}>
          {scene && (
            // Sahne geçişin dışındadır: soru değişir, konuşmanın geçtiği yer değişmez.
            <Stack gap="md" grow={beside || phone}>
              <SceneCard city={city} speaker={speaker} audio={talk} size={phone ? 'fill' : 'lg'} />
              {/* Sahnenin altında açılır: şıklar ne uzar ne yer değiştirir. */}
              {beside && hint}
            </Stack>
          )}
          <Stack grow={beside}>
            <ScreenTransition screenKey={question.id}>
              <Stack gap={phone ? 'sm' : 'md'}>
                {/* Yatay telefonda soru solda, şıklar sağdadır: hepsi ekrana sığar. */}
                <Grid maxColumns={tall ? 1 : 2} itemWidth="md" gap={phone ? 'sm' : 'md'}>
                  <Stack gap="sm">
                    <QuestionHeader audio={scene ? undefined : talk} position={{ value: index + 1, total: questions.length }}>
                      {question.title}
                    </QuestionHeader>
                    {/* Sorunun altında açılır: dinle butonu ve şıklar ekranda kalır. */}
                    {roomy && !tall && hint}
                  </Stack>
                  <Stack>
                    <AnswerGroup label={question.title} options={question.options} flow={flow} size={tall && (high || (roomy && (few || !scene))) ? 'xl' : 'lg'} />
                  </Stack>
                </Grid>
                {!beside && (tall || phone) && hint}
              </Stack>
            </ScreenTransition>
          </Stack>
        </Stack>
      </Stack>
    </SafeAreaScreen>
  );
}
