import { useEffect, useEffectEvent, useState, type ReactNode } from 'react';
import { FlashcardsIcon, GamepadIcon, HiddenObjectsIcon, ListenIcon, MatchTheWordsIcon, MemoryGameIcon, PlayIcon, SortIcon, SpellSprintIcon } from '@ds/icons';
import { ActionBar, AppOpening, AspectRatio, AudioPlayer, Button, Card, Carousel, CharacterStage, dealLetters, dealMemoryCards, FeedbackBar, FlashCard, GameCard, Grid, Heading, HiddenObject, Icon, Image, LearningImage, LoadingState, MatchPair, MemoryTile, OfflineState, PageHeader, ProcessFrames, ProgressBar, SafeAreaScreen, ScreenTransition, shuffle, SoundWelcome, SpellRow, Stack, Surface, Text, useAtLeast, useLoadingDelay, useMemoryGame, VideoPlayer, type AudioSource, type FeedbackBarProps, type HiddenObjectProps, type ImageSource, type ProcessFramesProps, type ProgressBarProps, type VideoPlayerProps, type WordName } from '@ds/ui';

/** Dersin kelimesi. Kelime oyunlarının hepsi aynı listeden kurulur. */
export interface GameWord {
  text: WordName;
  /** Kartın arkasındaki cümle. Kelimenin kendisi geçmez. */
  meaning: string;
  audio: AudioSource;
}

/** Dinlenecek öykü ya da kısa film. Öykünün yazılı hâli, filmin altyazısı vardır. */
export type Clip = {
  id: string;
  title: string;
  /** Başlamadan sorulur: çocuk neyi arayacağını bilir. */
  question: string;
  source: string;
  cover?: { source: ImageSource; alt: string };
} & ({ transcript: string } | { captions: VideoPlayerProps['captions'] });

/** `description` oyunun kartında, `task` oyunun kendi sayfasında yazar. */
const games = [
  { id: 'cards', title: 'Flashcards', description: 'Turn a card.', task: 'Say what it means. Then turn it.', icon: FlashcardsIcon, Board: Cards },
  { id: 'memory', title: 'Memory Game', description: 'Find two cards.', task: 'Find each picture and its word.', icon: MemoryGameIcon, Board: Memory },
  { id: 'match', title: 'Match the Words', description: 'Find each pair.', task: 'Tap a picture. Then tap its word.', icon: MatchTheWordsIcon, Board: Match },
  { id: 'spell', title: 'Spell Sprint', description: 'Build a word.', task: 'Listen. Then tap the letters.', icon: SpellSprintIcon, Board: Spell },
  { id: 'hidden', title: 'Hidden Objects', description: 'Look for hidden things.', task: 'Tap the things in the picture.', icon: HiddenObjectsIcon, Board: Hidden },
  { id: 'order', title: 'Story Order', description: 'What comes first?', task: 'Put the pictures in order.', icon: SortIcon, Board: Order },
] as const;
export type GameId = (typeof games)[number]['id'];

/** `offline`: bağlantı yok. `failed`: bağlantı var ama oyun gelmedi. Çocuğa olmayan bir nedeni söylemeyiz. */
export type Opened = 'ready' | 'offline' | 'failed';

export interface GamesProps {
  /** Dersin kelimeleri, en az altı. */
  words: GameWord[];
  /** Resimde aranacaklar. */
  hunt: Pick<HiddenObjectProps, 'label' | 'scene' | 'source' | 'alt' | 'objects'>;
  /** Sıraya dizilecek kareler ve doğru sıraları. */
  steps: Pick<ProcessFramesProps, 'label' | 'frames'> & { answer: readonly string[] };
  clips: Clip[];
  /** Verilirse ekran bu oyunla açılır: ders bitince doğrudan oyuna geçilir. */
  game?: GameId;
  /** Oyunun çizimlerini ve seslerini indirir, nasıl bittiğini söyler. */
  onOpen: (game: GameId) => Promise<Opened>;
}

/** Ders bitince çocuk günün kelimeleriyle oynar. Her kart kendi sayfasını açar, oradan buraya dönülür. */
export function Games({ words, hunt, steps, clips, game, onOpen }: GamesProps) {
  const [page, setPage] = useState<string>(game ?? 'home');
  const [played, setPlayed] = useState<readonly string[]>([]);
  const wide = useAtLeast('xl');
  const roomy = useAtLeast('md');
  const tall = useAtLeast('md', 'height');
  const layout = roomy ? (tall ? 'center' : 'beside') : 'top';
  const opened = games.find(({ id }) => id === page);
  const clip = clips.find(({ id }) => id === page);
  const onBack = () => setPage('home');

  return (
    <ScreenTransition screenKey={page} direction={page === 'home' ? 'back' : 'forward'}>
      {opened ? (
        <opened.Board
          words={words}
          hunt={hunt}
          steps={steps}
          shell={{ title: opened.title, task: opened.task, layout, onOpen: () => onOpen(opened.id), onBack }}
          onDone={() => setPlayed([...played, opened.id])}
        />
      ) : clip ? (
        <ClipPage clip={clip} onBack={onBack} />
      ) : (
        <SafeAreaScreen width={wide ? 'wide' : 'default'} scroll>
          <PageHeader title="Games" description="Play with today’s words." character={<CharacterStage motion={played.length > 0 ? 'breathe' : 'hello'} size={tall ? 'md' : 'sm'} grounded interactive />} />
          <Grid itemWidth="xs" maxColumns={wide ? 6 : 3} gap="sm">
            {games.map(({ id, title, description, icon }, index) => (
              <GameCard key={id} title={title} description={description} icon={icon} color={((index % 4) + 1) as 1 | 2 | 3 | 4} done={played.includes(id)} onPress={() => setPage(id)} />
            ))}
          </Grid>
          <Stack gap="sm">
            <Heading level={2} size="card">
              Listen and watch
            </Heading>
            <Carousel label="Stories and films" items={clips.map((item) => ({ id: item.id, label: item.title, content: <ClipCard clip={item} onPress={() => setPage(item.id)} /> }))} />
          </Stack>
        </SafeAreaScreen>
      )}
    </ScreenTransition>
  );
}

/** Uygulamanın ilk açılışı: amblem basar, sesler sorulur, oyunlar gelir. */
export function FirstOpening(props: GamesProps) {
  const [step, setStep] = useState<'opening' | 'sounds' | 'games'>('opening');
  return (
    <ScreenTransition screenKey={step}>
      {step === 'opening' && <AppOpening onFinish={() => setStep('sounds')} />}
      {step === 'sounds' && <SoundWelcome onDone={() => setStep('games')} />}
      {step === 'games' && <Games {...props} />}
    </ScreenTransition>
  );
}

/** Öykü ya da film. Resmi olmayanın kapağında sorusu yazar; kapak aynı boydadır, kartlar hizada kalır. */
function ClipCard({ clip, onPress }: { clip: Clip; onPress: () => void }) {
  const film = 'captions' in clip;
  return (
    <Card size="md" onPress={onPress}>
      <Stack gap="xs">
        {clip.cover === undefined ? (
          <AspectRatio ratio="16:9">
            <Surface tone="play" rounded>
              <Text size="question">{clip.question}</Text>
            </Surface>
          </AspectRatio>
        ) : (
          <Image source={clip.cover.source} alt="" ratio="16:9" corner="inner" />
        )}
        <Text strong>{clip.title}</Text>
        <Stack direction="horizontal" align="center" gap="xs">
          <Icon icon={film ? PlayIcon : ListenIcon} size="sm" />
          <Text size="label">{film ? 'Watch' : 'Listen'}</Text>
        </Stack>
      </Stack>
    </Card>
  );
}

function ClipPage({ clip, onBack }: { clip: Clip; onBack: () => void }) {
  const { title, question, source, cover } = clip;
  // Filmin kapağı kendi içindedir. Öykünün resmi yer varken çaların yanında durur.
  const picture = 'captions' in clip ? undefined : cover;
  return (
    <SafeAreaScreen width={picture ? 'wide' : 'default'} scroll>
      <PageHeader title={'captions' in clip ? 'Watch' : 'Listen'} onBack={onBack} />
      <Grid itemWidth="lg" maxColumns={picture ? 2 : 1} gap="lg">
        {picture && <LearningImage {...picture} />}
        <Stack gap="md">
          <Heading level={2} size="card">
            {question}
          </Heading>
          {'captions' in clip ? (
            <VideoPlayer title={title} source={source} captions={clip.captions} poster={cover?.source} />
          ) : (
            <AudioPlayer size="lg" title={title} source={source} transcript={clip.transcript} />
          )}
        </Stack>
      </Grid>
    </SafeAreaScreen>
  );
}

interface GamePageProps {
  title: string;
  task: string;
  /** Telefonda oyun adının altındadır. Yer varken kalan yerin ortasında, yatay telefonda adının yanında durur. */
  layout: 'top' | 'center' | 'beside';
  onOpen: () => Promise<Opened>;
  onBack: () => void;
  progress?: Pick<ProgressBarProps, 'label' | 'value' | 'max'>;
  /** Yatay telefonda oyunun adının altına geçen resim: harfler ilk ekranda kalır. */
  aside?: ReactNode;
  /** Oyun sürerken altta duran iş. Sonuç çubuğu gelince yerini ona bırakır. */
  footer?: ReactNode;
  /** İş bitince gelen sonuç çubuğu. Başka bir iş yazılmadıysa butonu oyunlara döndürür. */
  bar: Partial<FeedbackBarProps> & Pick<FeedbackBarProps, 'kind'>;
  children: ReactNode;
}

/** Bir oyunun sayfası. Adı ve geri butonu baştan durur: oyun yoldayken de, bağlantı yokken de geri dönülür. */
function GamePage({ title, task, layout, onOpen, onBack, progress, aside, footer, bar, children }: GamePageProps) {
  const [opened, setOpened] = useState<Opened>();
  const [isTrying, setTrying] = useState(true);
  const ready = opened === 'ready';
  const [centered, beside] = [layout === 'center', ready && layout === 'beside'];
  // Beklemenin ve kopuk bağlantının zemini bütün ekrandır. Çabuk gelen oyunda sessiz geçen ilk saniyede renk değişmez.
  const wait = useLoadingDelay(opened === undefined);
  const phase = wait === 'loading' || wait === 'long' ? wait : undefined;
  const open = () =>
    onOpen().then((result) => {
      setOpened(result);
      setTrying(false);
    });
  const start = useEffectEvent(open);
  useEffect(() => void start(), []);
  const retry = () => {
    setTrying(true);
    void open();
  };

  return (
    <SafeAreaScreen
      // Oyun gelmeden de aynıdır: gelince adı yana kaymaz.
      width={layout === 'beside' ? 'wide' : 'default'}
      tone={ready ? undefined : opened ? (opened === 'failed' ? 'record' : 'notice') : phase && 'calm'}
      scroll
      footer={ready && (bar.kind === null && footer ? footer : <FeedbackBar actionLabel="Back to games" onAction={onBack} keepSpace={centered} {...bar} />)}
    >
      <Stack direction={beside ? 'horizontal' : 'vertical'} align="stretch" gap="md" grow>
        <Stack gap="md" grow={beside}>
          <PageHeader title={title} description={task} onBack={onBack} />
          {ready && progress && <ProgressBar {...progress} hideLabel />}
          {ready && aside}
        </Stack>
        <Stack grow justify={centered ? 'center' : 'start'}>
          {ready ? (
            children
          ) : opened ? (
            <OfflineState size="full" reason={opened === 'failed' ? 'not-loaded' : 'offline'} title={opened === 'failed' ? 'This game did not open.' : undefined} icon={opened === 'failed' ? GamepadIcon : undefined} description="Your words are still here." retrying={isTrying} onRetry={retry} />
          ) : (
            <LoadingState phase={phase} />
          )}
        </Stack>
      </Stack>
    </SafeAreaScreen>
  );
}

interface BoardProps extends Pick<GamesProps, 'words' | 'hunt' | 'steps'> {
  /** Oyunun sayfasına olduğu gibi geçer. */
  shell: Pick<GamePageProps, 'title' | 'task' | 'layout' | 'onOpen' | 'onBack'>;
  onDone: () => void;
}

/** Bilinmeyen kart sıranın sonuna geçer ve yeniden gelir. */
function Cards({ words, shell, onDone }: BoardProps) {
  const [queue, setQueue] = useState(words);
  const [at, setAt] = useState(0);
  const shown = Math.min(at, queue.length - 1);
  const card = queue[shown]!;
  const again = () => {
    setQueue([...queue, card]);
    setAt(at + 1);
  };
  const know = () => {
    setAt(at + 1);
    if (at === queue.length - 1) onDone();
  };
  return (
    <GamePage
      {...shell}
      progress={{ label: 'Words you know', value: at - (queue.length - words.length), max: words.length }}
      footer={
        <ActionBar
          keepSpace={shell.layout === 'center'}
          secondary={
            <Button variant="secondary" onPress={again}>
              Again
            </Button>
          }
        >
          <Button onPress={know}>I know it</Button>
        </ActionBar>
      }
      bar={{ kind: at === queue.length ? 'correct' : null, title: 'You know all the words.' }}
    >
      <ScreenTransition screenKey={String(shown)}>
        <Stack grow align="center" justify={shell.layout === 'center' ? 'center' : 'start'}>
          <FlashCard text={card.text} word={card.text} back={card.meaning} audio={card.audio} />
        </Stack>
      </ScreenTransition>
    </GamePage>
  );
}

/** Kelimelerin ilk yarısı burada, kalanı eşlemededir: kartların hepsi telefonda tek ekrana sığar. */
function Memory({ words, shell, onDone }: BoardProps) {
  const [cards] = useState(() => dealMemoryCards(words.slice(0, words.length / 2).map(({ text }) => text)));
  const game = useMemoryGame({ cards, onDone });
  return (
    <GamePage
      {...shell}
      progress={{ label: 'Pairs found', value: game.matched.length, max: cards.length / 2 }}
      bar={{ kind: game.done ? 'correct' : null, title: 'You found all the pairs.' }}
    >
      <Grid itemWidth="xs" maxColumns={3} gap="sm">
        {cards.map((card, index) => (
          <MemoryTile
            key={card.id}
            size={shell.layout === 'center' ? 'lg' : 'md'}
            text={card.pairId}
            word={card.id.endsWith('-a') ? (card.pairId as WordName) : undefined}
            position={{ value: index + 1, total: cards.length }}
            status={game.status(card)}
            onPress={() => game.flip(card.id)}
          />
        ))}
      </Grid>
    </GamePage>
  );
}

function Match({ words, shell, onDone }: BoardProps) {
  const [found, setFound] = useState(0);
  const [pairs] = useState(() => shuffle(words.slice(words.length / 2)).map(({ text }) => ({ text, pairId: text })));
  const pictures = pairs.map((pair) => ({ ...pair, id: `${pair.text}-picture`, word: pair.text }));
  // Kelimeler bir satır kayar: hiçbiri kendi çiziminin karşısında durmaz.
  const names = [...pairs.slice(1), ...pairs.slice(0, 1)].map((pair) => ({ ...pair, id: `${pair.text}-name` }));
  return (
    <GamePage
      {...shell}
      progress={{ label: 'Pairs found', value: found, max: pairs.length }}
      bar={{ kind: found === pairs.length ? 'correct' : null, title: 'Every picture has its word.' }}
    >
      <Stack align="center">
        <MatchPair label={shell.title} left={pictures} right={names} onMatch={() => setFound(found + 1)} onDone={onDone} />
      </Stack>
    </GamePage>
  );
}

/** Yazılan kelimenin anlamını sonuç çubuğu söyler. */
function Spell({ words, shell, onDone }: BoardProps) {
  // En kısa üç kelime yazılır. Tepside bir fazla harf durur.
  const [rounds] = useState(() => [...words].sort((one, other) => one.text.length - other.text.length).slice(0, 3).map((word) => ({ ...word, letters: dealLetters(word.text, ['o']) })));
  const [round, setRound] = useState(0);
  const [written, setWritten] = useState(0);
  const { text, meaning, letters, audio } = rounds[round]!;
  const last = round === rounds.length - 1;
  const beside = shell.layout === 'beside';
  // Duymayan çocuk kelimeyi çizimden bulur. Anlatım kelimeyi söylemez.
  const picture = <LearningImage size="md" word={text} alt={meaning} ratio="16:9" />;
  const write = () => {
    setWritten(written + 1);
    if (last) onDone();
  };
  return (
    <GamePage
      {...shell}
      progress={{ label: 'Words you wrote', value: written, max: rounds.length }}
      aside={beside && picture}
      bar={{ kind: written > round ? 'correct' : null, title: last ? 'You wrote all the words.' : meaning, ...(!last && { actionLabel: 'Next word', onAction: () => setRound(round + 1) }) }}
    >
      <ScreenTransition screenKey={text}>
        <Stack gap="md" grow align="center" justify={shell.layout === 'center' ? 'center' : 'start'}>
          {!beside && picture}
          <SpellRow word={text} letters={letters} audio={audio} onCorrect={write} />
        </Stack>
      </ScreenTransition>
    </GamePage>
  );
}

function Hidden({ hunt, shell, onDone }: BoardProps) {
  const [done, setDone] = useState(false);
  const finish = () => {
    setDone(true);
    onDone();
  };
  return (
    // Bulunca karakter resmin kenarında sevinir, çubukta ikincisi durmaz. Yatay telefonda resim ile kelimeleri oyun kendi yan yana dizer.
    <GamePage {...shell} layout={shell.layout === 'beside' ? 'top' : shell.layout} bar={{ kind: done ? 'correct' : null, title: 'You see everything!', character: false }}>
      <HiddenObject {...hunt} onDone={finish} />
    </GamePage>
  );
}

function Order({ steps, shell, onDone }: BoardProps) {
  const [order, setOrder] = useState<readonly string[]>(steps.frames.map(({ id }) => id));
  const [checked, setChecked] = useState(false);
  const right = order.every((id, index) => id === steps.answer[index]);
  const check = () => {
    setChecked(true);
    if (right) onDone();
  };
  const move = (next: readonly string[]) => {
    setOrder(next);
    setChecked(false);
  };
  return (
    // Yeri yanlış olan kare bunu kendi üstünde söyler: "Check" yerinde kalır, çubuk oyun bitince gelir.
    <GamePage
      {...shell}
      footer={
        <ActionBar keepSpace={shell.layout === 'center'}>
          <Button onPress={check}>Check</Button>
        </ActionBar>
      }
      bar={{ kind: checked && right ? 'correct' : null, title: 'That’s the right order.' }}
    >
      <ProcessFrames {...steps} checked={checked} onOrder={move} />
    </GamePage>
  );
}
