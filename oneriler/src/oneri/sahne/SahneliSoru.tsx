import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { loadNeighbour, loadScene, type NeighbourName, type SceneName } from '@ds/art';
import { AnswerGroup, Celebration, FeedbackBar, HintButton, LessonProgress, QuestionHeader, SafeAreaScreen, ScreenTransition, Stack, useAnswerFlow, useAtLeast, useAudio, useReducedMotion, Waveform } from '@ds/ui';
import type { QuestionProps } from '@ekranlar/Question/Question.tsx';

export interface SahneliSoruProps extends Omit<QuestionProps, 'city'> {
  /** Konuşmanın geçtiği yer. */
  scene: SceneName;
  /** Konuşan kişi. */
  neighbour: NeighbourName;
}

/** İnmiş çizimler. Sıradaki soruda kart boş açılmaz, çizim ikinci kez belirmez. */
const drawn = new Map<string, string>();

/** Marka çizimi. İçerik yalnızca `@ds/art` paketindendir. */
function useArt(load: () => Promise<string>, name: string) {
  const [art, setArt] = useState(drawn.get(name) ?? '');
  useEffect(() => {
    let live = true;
    void load().then((svg) => {
      drawn.set(name, svg);
      if (live) setArt(svg);
    });
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- neyin yükleneceğini ad söyler
  }, [name]);
  return art;
}

/** Kart kısaldığında sahne kırpılır, daralmaz. */
const cover = (svg: string) => svg.replace('<svg ', '<svg preserveAspectRatio="xMidYMax slice" ');

/** Konuşan ile yeri. Cevap için bilgi taşımaz: okuyucu atlar. */
function SahneKarti({ scene, neighbour, speaking, short }: Pick<SahneliSoruProps, 'scene' | 'neighbour'> & { speaking: boolean; short: boolean }) {
  const place = useArt(() => loadScene(scene), scene);
  const person = useArt(() => loadNeighbour(neighbour), neighbour);
  // Azaltılmış harekette komşu yerinden oynamaz: söz yalnızca belirir, dalgası da durur.
  const still = useReducedMotion();
  return (
    <div className="on-sahne__kart" data-short={short || undefined} data-speaking={(speaking && !still) || undefined} aria-hidden="true">
      <span className="on-sahne__resim">
        <span className="on-sahne__yer" data-ready={place ? '' : undefined} dangerouslySetInnerHTML={{ __html: cover(place) }} />
        <span className="on-sahne__komsu" data-ready={person ? '' : undefined}>
          <span className="on-sahne__kisi" dangerouslySetInnerHTML={{ __html: person }} />
          {speaking && (
            <span className="on-sahne__soz">
              <Waveform state="playing" tone="inherit" />
            </span>
          )}
        </span>
      </span>
      <Oyuk />
    </div>
  );
}

/** Ses düğmesinin yeri: kartın sol alt köşesi, 8 px payla. Kartın kenarı oyuğa 16 px yuvarlanarak girer. */
const Oyuk = () => (
  <svg className="on-sahne__oyuk" viewBox="0 0 105 105" aria-hidden="true">
    <path d="M0 0H1A16 16 0 0 0 17 16H53A36 36 0 0 1 89 52V88A16 16 0 0 0 105 104V105H0Z" />
  </svg>
);

/** Soru ekranının kopyası. Değişen: sahne kartı, büyüyen soru ve kalkan şehir pencereleri. Geniş ekranda kart solda, soru ile şıklar sağda tek bloktur. */
export function SahneliSoru({ questions, scene, neighbour, onClose }: SahneliSoruProps) {
  const [index, setIndex] = useState(0);
  const [firstTries, setFirstTries] = useState(0);
  const tall = useAtLeast('md', 'height');
  const high = useAtLeast('lg', 'height');
  const centered = useAtLeast('md') && tall;
  const wide = useAtLeast('lg') && tall;
  // Tablette kart sorunun üstündedir ve boy ister. Kısa ekranda, yatay telefondaki gibi, bugünkü düzen kalır.
  const card = tall && (!centered || wide || high);
  const question = questions[Math.min(index, questions.length - 1)]!;
  const talk = useAudio(question.audio);
  const flow = useAnswerFlow({
    questionId: question.id,
    answer: question.answer,
    onResult: (attempts, correct) => correct && attempts === 1 && setFirstTries(firstTries + 1),
  });
  const hinting = flow.isHintReady && !flow.feedback;

  if (index === questions.length) {
    const stars = (1 + Math.floor((3 * firstTries) / questions.length)) as 1 | 2 | 3 | 4;
    return <Celebration kind="task" title="Task done!" stars={stars} ink={2} actionLabel="Go on" onAction={onClose} />;
  }

  const next = () => {
    if (flow.isFinished) return setIndex(index + 1);
    if (flow.feedback === 'not-yet') talk.replay();
    flow.proceed();
  };

  const top = (beside?: ReactNode) => (
    <div className="on-sahne" data-place={wide ? 'beside' : centered ? 'above' : undefined} style={{ '--_options': question.options.length } as CSSProperties}>
      <div className="on-sahne__ust" data-card={card || undefined}>
        {/* Telefonda dört şık ya da kısa ekran varsa kart alçalır: bütün şıklar ilk bakışta görünür. */}
        {card && <SahneKarti scene={scene} neighbour={neighbour} speaking={talk.playing} short={!centered && (!high || question.options.length > 3)} />}
        <QuestionHeader audio={talk} position={{ value: index + 1, total: questions.length }}>
          {question.title}
        </QuestionHeader>
        {beside}
      </div>
    </div>
  );
  const answers = <AnswerGroup label={question.title} options={question.options} flow={flow} size={tall ? 'xl' : 'lg'} />;
  const hint = hinting && <HintButton hint={question.hint} defaultOpen />;

  return (
    <SafeAreaScreen
      emblem={centered && card ? undefined : 'bottom-right'}
      width={wide ? 'wide' : 'default'}
      scroll
      footer={<FeedbackBar kind={flow.feedback} playKey={flow.attempts} onAction={next} keepSpace={centered} />}
    >
      <LessonProgress value={index + (flow.isFinished ? 1 : 0)} total={questions.length} onClose={onClose} />
      <ScreenTransition screenKey={question.id}>
        <Stack gap="md" grow justify={centered ? 'center' : 'start'}>
          {wide ? (
            top(
              <Stack gap="md">
                {answers}
                {hint}
              </Stack>,
            )
          ) : (
            <>
              {top()}
              {answers}
              {hint}
            </>
          )}
        </Stack>
      </ScreenTransition>
    </SafeAreaScreen>
  );
}
