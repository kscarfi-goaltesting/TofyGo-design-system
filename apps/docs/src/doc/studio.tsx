import { useEffect, useEffectEvent, useId, useRef, useState, type ComponentType, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { hasCharacter } from '@ds/brand';
import { PlayerContext, skillNames, timing, useAnswerFlow, useSpeech, type CharacterMotion, type MomentName, type Player } from '@ds/core';
import { CheckCircleIcon, LinkIcon, PlayIcon, SlowIcon, StopIcon } from '@ds/icons';
import { characterMotions, loadCharacterMotion } from '@ds/motion';
import manifest from '@ds/player/manifest.json';
import { createRecorder } from '@ds/player/recorder';
import { AppProvider, Button, Icon, SegmentedControl, Select } from '@ds/react';
import { repository } from '../../../../docs/yayin.json';
import { kebab } from '../kebab.ts';
import { pageId, setHash, useHash } from './anchor.ts';
import { DocLink } from './layout.tsx';
import { tokenValue } from './motion.tsx';
import { useDocGlobals } from './scope.tsx';
import { Live } from './story.tsx';
import { pageUrl } from './urls.ts';
import { useWide } from './wide.ts';
import './studio.css';

/** Görüntünün, sesin ve titreşimin vuruşları arasında kabul edilen en büyük fark, ms. */
const near = 25;
const slow = 0.25;

/* ---------- Anlar ---------- */

const groups: readonly { name: string; moments: readonly MomentName[] }[] = [
  { name: 'Dokunuş', moments: ['tap', 'press', 'select', 'back', 'step', 'hold', 'screen-change', 'notice'] },
  { name: 'Cevap', moments: ['correct', 'not-yet', 'hint'] },
  { name: 'Beceri', moments: ['skill-reading', 'skill-listening', 'skill-speaking', 'skill-writing', 'ink'] },
  { name: 'Görev ve şehir', moments: ['stamp', 'task-done', 'city-done', 'passport-open'] },
  { name: 'Oyun', moments: ['card-flip', 'match', 'letter', 'object-found'] },
  { name: 'Konuşma', moments: ['listen', 'your-turn', 'recorded'] },
  { name: 'Ayar', moments: ['switch-on', 'switch-off'] },
  { name: 'Yetişkin', moments: ['danger'] },
  {
    name: 'Tofy',
    moments: ['character-hello', 'character-correct', 'character-not-yet', 'character-found', 'character-think', 'character-rest', 'character-jump', 'character-high-five', 'character-walk'],
  },
  { name: 'Açılış ve imza', moments: ['app-open', 'signature', 'signature-short'] },
];
const moments = groups.flatMap((group) => group.moments);
const opening: MomentName = 'correct';

interface Sound {
  name: string;
  files: string[];
  audible: number;
  beats?: number[];
  when: string;
}
const sounds = new Map((manifest.sounds as Sound[]).map((sound) => [sound.name, sound]));
/** Sesi olmayan anın adı ses listesinde yoktur. */
const unheard: Partial<Record<MomentName, string>> = { step: 'Adım geçildi', hold: 'Basılı tutuldu', listen: 'Kelime dinleniyor', danger: 'Silme onaylandı' };
const nameOf = (moment: MomentName) => (sounds.get(moment)?.when ?? unheard[moment] ?? moment).replace(/[:(,].*/, '').trim();

const devices = [
  { value: 'ios', label: 'iPhone' },
  { value: 'android', label: 'Android' },
  { value: 'web', label: 'Tarayıcı' },
] as const;
type Device = (typeof devices)[number]['value'];
type Beat = readonly [at: number, how: string | number];
const feels = manifest.haptics.feels as unknown as Record<string, Record<Device, readonly Beat[]>>;
const beatsOf = (moment: MomentName, device: Device): readonly Beat[] => feels[(manifest.haptics.moments as Record<string, string>)[moment] ?? '']?.[device] ?? [];

/** Vuruşun gücü, 0-1. Tarayıcı güç bilmez, süre bilir: uzun titreşim güçlü gelir. */
const strengths: Record<string, number> = {
  selection: 0.3,
  light: 0.45,
  soft: 0.5,
  rigid: 0.65,
  medium: 0.75,
  heavy: 1,
  'clock-tick': 0.3,
  'toggle-off': 0.4,
  'context-click': 0.45,
  'toggle-on': 0.5,
  'gesture-start': 0.5,
  'gesture-end': 0.5,
  'virtual-key': 0.6,
  confirm: 0.8,
  'long-press': 1,
};
const longest = 48;
const strengthOf = (how: string | number) => (typeof how === 'number' ? 0.2 + (0.8 * how) / longest : (strengths[how] ?? 0.5));

/* ---------- Saat ---------- */

// Sayfanın kendi beklemesi. Sahnenin saati değişince bu değişmez.
const { setTimeout: realTimeout, clearTimeout: realClear } = window;
const pause = (ms: number, signal: AbortSignal) =>
  new Promise<void>((done) => {
    const timer = realTimeout(done, ms);
    signal.addEventListener('abort', () => (realClear(timer), done()), { once: true });
  });
const frame = () => new Promise<number>((done) => requestAnimationFrame(done));

interface StageClock {
  now(): number;
  set(at: number): void;
  leave(): void;
}
/**
 * Sahnenin saati. Bileşen saati her seferinde sorar; sahne oynarken cevap buradan gelir, `speed` 0.25 ise dörtte bir hızla yürür.
 * Geç kalan zamanlayıcı kendi vaktinde, aynı kareye düşenler aynı anda sayılır: ölçü makinenin yoğunluğundan etkilenmez.
 */
function takeClock(speed: number): StageClock {
  const { setTimeout, setInterval, requestAnimationFrame, cancelAnimationFrame } = window;
  const { now: date } = Date;
  const tick = performance.now.bind(performance);
  const [day, start] = [date(), tick()];
  let at = 0;
  let since = start;
  let held = true;
  let release = 0;
  let stamped = 0;
  const set = (next: number) => {
    [at, since, held] = [next, tick(), true];
    cancelAnimationFrame(release);
    release = requestAnimationFrame(() => (held = false));
  };
  const now = () => {
    if (!held) set(at + (tick() - since) * speed);
    return at;
  };
  set(0);
  window.setTimeout = ((run: (...args: unknown[]) => void, ms = 0, ...args: unknown[]) => {
    const due = now() + ms;
    return setTimeout(() => {
      set(due);
      run(...args);
    }, ms / speed);
  }) as typeof window.setTimeout;
  window.setInterval = ((run: (...args: unknown[]) => void, ms = 0, ...args: unknown[]) => setInterval(run, ms / speed, ...args)) as typeof window.setInterval;
  // Geri giden kare saati, dönen bir çizimi baştan başlatırdı.
  window.requestAnimationFrame = (run) => requestAnimationFrame((stamp) => run((stamped = Math.max(stamped, start + at + Math.max(0, stamp - since) * speed))));
  performance.now = () => start + now();
  Date.now = () => day + now();
  return {
    now,
    set,
    leave() {
      cancelAnimationFrame(release);
      Object.assign(window, { setTimeout, setInterval, requestAnimationFrame });
      Reflect.deleteProperty(performance, 'now');
      Date.now = date;
    },
  };
}

/* ---------- Görüntü ---------- */

/**
 * Görüntünün vurduğu yer. `appears`: parça sayfaya gelir. `starts`: kıpırdar. `lands`: yerine varır. `presses`: dibe basar.
 * Karakterin vuruşu hareketinin kendi dosyasında yazılıdır.
 */
type Strike = { part: string; at: 'appears' | 'starts' | 'lands' | 'presses'; count?: number } | { motion: CharacterMotion };

const timingOf = (animation: Animation) => animation.effect!.getComputedTiming();
const endOf = (animation: Animation) => Number(timingOf(animation).endTime);
const delayOf = (animation: Animation) => timingOf(animation).delay ?? 0;
const ends = (animation: Animation) => Number.isFinite(endOf(animation));

/** Parça hareketinin kaçıncı milisaniyesinde yerine varır, kaçıncısında dibe basar? Hareket sarılır, çizilen yerinden okunur. */
function poseBeat(element: Element, animations: readonly Animation[], at: 'lands' | 'presses'): number {
  const held = animations.map((animation) => animation.currentTime);
  const end = Math.max(...animations.map(endOf));
  const pose = (time: number) => {
    for (const animation of animations) animation.currentTime = Math.min(time, endOf(animation) - 0.01);
    const { transform } = getComputedStyle(element);
    const { a, b, e, f } = new DOMMatrix(transform === 'none' ? '' : transform);
    return { scale: Math.hypot(a, b), x: e, y: f };
  };
  const [first, last] = [pose(0), pose(end)];
  const way = (from: typeof last) => Math.hypot(from.x - last.x, from.y - last.y);
  // Yolda gelen parça yeriyle, olduğu yerde inen parça boyuyla ölçülür.
  const moves = way(first) > 1;
  const close = Math.min(0.5, way(first) / 40);
  const there = (now: typeof last) => (moves ? way(now) <= close : Math.abs(now.scale - last.scale) <= 0.002);
  let beat = at === 'lands' ? end : 0;
  let peak = first.scale;
  let least = Infinity;
  for (let time = 0; time <= end; time += 2) {
    const now = pose(time);
    if (at === 'lands' && time > 0 && there(now)) {
      beat = time;
      break;
    }
    // Kalkıştan sonraki ilk dip: parça oradan yeniden büyür.
    if (at === 'presses') {
      if (now.scale > peak) [peak, least] = [now.scale, Infinity];
      else if (now.scale < least) [beat, least] = [time, now.scale];
      else if (now.scale > least + 0.002 && least < peak - 0.005) break;
    }
  }
  animations.forEach((animation, index) => (animation.currentTime = held[index]!));
  return beat;
}

interface Bar {
  from: number;
  to: number;
  /** Vuruşu veren parçanın hareketi. */
  main: boolean;
}
/** Bir oynayışın izi. Yerler sahnenin ilk kıpırtısından sayılır, ms. */
interface Trace {
  bars: readonly Bar[];
  /** Görüntünün vurduğu anlar. */
  hits: readonly number[];
  /** Bileşenin anı istediği yerler. Ses ve titreşim buradan başlar. */
  asks: readonly number[];
  /** Dokunuştan ilk kıpırtıya. */
  lead: number;
  end: number;
}

/* ---------- Sahneler ---------- */

/** Sahnedeki parmak. */
interface Hand {
  tap(selector: string, index?: number): void;
  /** İner, kalkarken tıklar. */
  press(selector: string, index?: number): Promise<void>;
  /** Kaydırıcıyı verilen değere götürür. */
  slide(selector: string, value: number): void;
  wait(ms: number): Promise<void>;
}
interface Scene {
  /** Sahnedeki bileşen. Adı kendi sayfasına götürür. */
  by?: string;
  View: ComponentType<{ on: boolean }>;
  /** `wide`: bileşen kabını doldurur. `phone`: bütün ekran, bir telefonun içinde. */
  form?: 'wide' | 'phone';
  audience?: 'adult';
  /** Andan önce olanlar: ilk kart seçilir, mikrofon açılır. */
  before?: (hand: Hand) => Promise<void> | void;
  /** Anı başlatan dokunuş. Yoksa `on` başlatır. */
  play?: (hand: Hand) => Promise<void> | void;
  strikes: readonly Strike[];
  /** Sahnenin dışında beliren parça. */
  outside?: string;
  /** Kendi hareketi olmayan an: nedeni, görüntünün yerinde yazar. Anı sayfa ister. */
  still?: string;
  /** En az bu kadar beklenir: sessiz markada kutlamanın süresini ses söylemez. */
  least?: number;
}
const nothing = () => {};
/** Karakterin çizimi bundan geç geldiyse ağdan iniyordur, ms. */
const late = 60;
const longestWait = 6000;

// Paketin girişi bütün bileşenleri indirir. Sahne yalnızca kendi bileşenini ister, o da seçilince.
/* eslint-disable ds/no-deep-import */
const question = [
  { value: 'bicycle', label: 'a bicycle', word: 'bicycle' },
  { value: 'umbrella', label: 'an umbrella', word: 'umbrella' },
] as const;
const answerScene = (choice: number, answer?: string) => async (): Promise<Scene> => {
  const [{ AnswerGroup }, { FeedbackBar }] = await Promise.all([import('../../../../packages/react/src/AnswerGroup/AnswerGroup.tsx'), import('../../../../packages/react/src/FeedbackBar/FeedbackBar.tsx')]);
  function View() {
    const flow = useAnswerFlow({ answer });
    return (
      <>
        <AnswerGroup label="Which one can you ride?" layout="grid" options={question} flow={flow} />
        <FeedbackBar kind={flow.feedback} playKey={flow.attempts} hasAudio={false} onAction={flow.proceed} />
      </>
    );
  }
  return { by: answer === undefined ? 'AnswerGroup' : 'FeedbackBar', View, form: 'phone', play: (hand) => hand.tap('[role=radio]', choice), strikes: [{ part: answer === undefined ? '.ds-state' : '.ds-face-badge__pill', at: 'starts' }] };
};
const buttonScene = (variant: 'primary' | 'secondary', label: string) => async (): Promise<Scene> => ({
  by: 'Button',
  View: () => (
    <Button variant={variant} onPress={nothing}>
      {label}
    </Button>
  ),
  play: (hand) => hand.press('.ds-button'),
  strikes: [{ part: '.ds-button', at: 'lands' }],
});
const skillScene = (skill: (typeof skillNames)[number]) => async (): Promise<Scene> => {
  const { SkillProgress } = await import('../../../../packages/react/src/SkillProgress/SkillProgress.tsx');
  const done = Object.fromEntries(skillNames.slice(0, skillNames.indexOf(skill)).map((name) => [name, true]));
  return { by: 'SkillProgress', View: ({ on }) => <SkillProgress size="xl" city="London" cityId="london" skills={{ ...done, [skill]: on }} />, strikes: [{ part: '.ds-emblem__segment', at: 'presses' }] };
};
const switchScene = (from: boolean) => async (): Promise<Scene> => {
  const { Switch } = await import('../../../../packages/react/src/Switch/Switch.tsx');
  return { by: 'Switch', View: () => <Switch label="Music" defaultChecked={from} />, play: (hand) => hand.tap('input'), strikes: [{ part: '.ds-switch__knob', at: 'lands' }] };
};
const characterScene = (motion: CharacterMotion) => async (): Promise<Scene> => {
  const [{ CharacterStage }] = await Promise.all([import('../../../../packages/react/src/CharacterStage/CharacterStage.tsx'), loadCharacterMotion(motion)]);
  return { by: 'CharacterStage', View: ({ on }) => <CharacterStage key={String(on)} motion={on ? motion : 'breathe'} paused={!on} size="lg" />, strikes: [{ motion }] };
};
const speechScene = (before: Scene['before']) => async (): Promise<Scene> => {
  const [{ SpeakButton }, { pretendSpeech }] = await Promise.all([import('../../../../packages/react/src/SpeakButton/SpeakButton.tsx'), import('../media/demo-sound.ts')]);
  function View() {
    const speech = useSpeech({ createSpeech: pretendSpeech });
    return <SpeakButton text="I like cats." phase={speech.phase} level={speech.level} onStart={speech.start} onStop={speech.stop} />;
  }
  return { by: 'SpeakButton', View, ...(before && { before }), play: (hand) => hand.tap('.ds-speak-button__press'), strikes: [{ part: '.ds-speak-button__face', at: 'starts' }] };
};
const signatureScene = async (): Promise<Scene> => {
  const { Logo } = await import('../../../../packages/react/src/Logo/Logo.tsx');
  return { by: 'Logo', View: () => <Logo size="lg" />, strikes: [], still: 'Reklamın ve videonun sonunda çalar. Uygulamada hareketi yok.' };
};

const scenes: Record<MomentName, () => Promise<Scene>> = {
  tap: buttonScene('secondary', 'Show the map'),
  press: buttonScene('primary', 'Start'),
  select: answerScene(0),
  async back() {
    const { PageHeader } = await import('../../../../packages/react/src/PageHeader/PageHeader.tsx');
    return { by: 'PageHeader', form: 'wide', View: () => <PageHeader title="My passport" onBack={nothing} />, play: (hand) => hand.press('.ds-page-header__back button'), strikes: [{ part: '.ds-icon-button', at: 'lands' }] };
  },
  async step() {
    const { Slider } = await import('../../../../packages/react/src/Slider/Slider.tsx');
    return { by: 'Slider', form: 'wide', View: () => <Slider label="Daily goal" min={5} max={30} step={5} defaultValue={10} />, play: (hand) => hand.slide('input', 15), strikes: [{ part: '.ds-slider__rail', at: 'starts' }] };
  },
  hold: async () => ({ View: () => null, strikes: [], still: 'Basılı tutmak yalnızca telefonda var. Menü orada açılır.' }),
  async 'screen-change'() {
    const [{ ScreenTransition }, { Surface }, { QuestionHeader }] = await Promise.all([
      import('../../../../packages/react/src/ScreenTransition/ScreenTransition.tsx'),
      import('../../../../packages/react/src/Surface/Surface.tsx'),
      import('../../../../packages/react/src/QuestionHeader/QuestionHeader.tsx'),
    ]);
    return {
      by: 'ScreenTransition',
      form: 'phone',
      View: ({ on }) => (
        <ScreenTransition screenKey={on ? 'two' : 'one'}>
          <Surface tone={on ? 'calm' : 'page'} fill>
            <QuestionHeader position={`Question ${on ? 2 : 1} of 3`}>{on ? 'What does Mia buy?' : 'Where is the red bus?'}</QuestionHeader>
          </Surface>
        </ScreenTransition>
      ),
      strikes: [{ part: '.ds-screen-transition__screen', at: 'starts' }],
    };
  },
  async notice() {
    const { ToastProvider, useToast } = await import('../../../../packages/react/src/Toast/Toast.tsx');
    function Save() {
      const toast = useToast();
      return (
        <Button variant="secondary" onPress={() => toast.show({ title: 'Saved to your notebook', tone: 'correct' })}>
          Save the word
        </Button>
      );
    }
    const View = () => (
      <ToastProvider>
        <Save />
      </ToastProvider>
    );
    return { by: 'Toast', View, play: (hand) => hand.tap('.ds-button'), strikes: [{ part: '.ds-toasts__hold', at: 'starts' }], outside: '.ds-toasts' };
  },
  correct: answerScene(0, 'bicycle'),
  'not-yet': answerScene(1, 'bicycle'),
  async hint() {
    const { HintButton } = await import('../../../../packages/react/src/HintButton/HintButton.tsx');
    return { by: 'HintButton', form: 'wide', View: () => <HintButton hint="Look at the sky in the picture." />, play: (hand) => hand.tap('.ds-button'), strikes: [{ part: '.ds-hint-button__hint', at: 'starts' }] };
  },
  'skill-reading': skillScene('reading'),
  'skill-listening': skillScene('listening'),
  'skill-speaking': skillScene('speaking'),
  'skill-writing': skillScene('writing'),
  async ink() {
    const { InkCounter } = await import('../../../../packages/react/src/InkCounter/InkCounter.tsx');
    return { by: 'InkCounter', View: ({ on }) => <InkCounter size="lg" value={on ? 27 : 24} />, strikes: [{ part: '.ds-ink-counter__drop', at: 'lands' }] };
  },
  async stamp() {
    const { Stamp } = await import('../../../../packages/react/src/Stamp/Stamp.tsx');
    return { by: 'Stamp', View: ({ on }) => <Stamp size="xl" city="london" state={on ? 'stamped' : 'empty'} animated />, strikes: [{ part: '.ds-stamp__print', at: 'lands' }] };
  },
  async 'task-done'() {
    const [{ Celebration }] = await Promise.all([import('../../../../packages/react/src/Celebration/Celebration.tsx'), hasCharacter && loadCharacterMotion('stamp')]);
    return { by: 'Celebration', form: 'phone', View: ({ on }) => on && <Celebration kind="task" title="You read it all!" stars={3} ink={2} taskNumber={1} onAction={nothing} />, strikes: [{ motion: 'stamp' }], least: 2200 };
  },
  async 'city-done'() {
    const [{ Celebration }, { loadPrintedStamp }] = await Promise.all([import('../../../../packages/react/src/Celebration/Celebration.tsx'), import('@ds/art')]);
    await Promise.all([loadPrintedStamp('london'), hasCharacter && loadCharacterMotion('jump'), hasCharacter && loadCharacterMotion('breathe')]);
    return {
      by: 'Celebration',
      form: 'phone',
      View: ({ on }) => on && <Celebration kind="city" city="london" title="We were here!" ink={5} onAction={nothing} />,
      strikes: [{ part: '.ds-stamp__print', at: 'lands' }, { motion: 'jump' }, { part: '.ds-celebration__title', at: 'lands' }],
      least: 3000,
    };
  },
  async 'passport-open'() {
    const [{ PassportPage }, { ScreenTransition }, { Surface }] = await Promise.all([
      import('../../../../packages/react/src/PassportPage/PassportPage.tsx'),
      import('../../../../packages/react/src/ScreenTransition/ScreenTransition.tsx'),
      import('../../../../packages/react/src/Surface/Surface.tsx'),
    ]);
    const stamps = [
      { city: 'istanbul', stamped: true, note: '24 May' },
      { city: 'london', stamped: true, note: '2 June' },
      { city: 'tokyo', stamped: false },
    ] as const;
    return {
      by: 'PassportPage',
      form: 'phone',
      View: ({ on }) => (
        <ScreenTransition screenKey={on ? 'passport' : 'home'}>
          <Surface tone="page" fill>
            {on ? <PassportPage title="My passport" stamps={stamps} /> : <Button variant="secondary">My passport</Button>}
          </Surface>
        </ScreenTransition>
      ),
      strikes: [{ part: '.ds-screen-transition__screen', at: 'starts' }],
    };
  },
  async 'card-flip'() {
    const { FlashCard } = await import('../../../../packages/react/src/FlashCard/FlashCard.tsx');
    return { by: 'FlashCard', View: () => <FlashCard text="umbrella" word="umbrella" back="It keeps you dry in the rain." />, play: (hand) => hand.tap('.ds-flash-card__card'), strikes: [{ part: '.ds-flip__side', at: 'starts' }] };
  },
  async match() {
    const { MatchPair } = await import('../../../../packages/react/src/MatchPair/MatchPair.tsx');
    const words = ['key', 'bread'] as const;
    const left = words.map((word) => ({ id: `${word}-picture`, pairId: word, text: word, word }));
    const right = [...words].reverse().map((word) => ({ id: `${word}-word`, pairId: word, text: word }));
    return {
      by: 'MatchPair',
      form: 'wide',
      View: () => <MatchPair label="Match the words" left={left} right={right} />,
      before: (hand) => hand.tap('.ds-match-pair__piece', 0),
      play: (hand) => hand.tap('.ds-match-pair__piece', 3),
      strikes: [{ part: '.ds-match-pair__piece[data-status=correct]', at: 'starts', count: 2 }],
    };
  },
  async letter() {
    const { SpellRow } = await import('../../../../packages/react/src/SpellRow/SpellRow.tsx');
    const letters = [...'tac'].map((letter) => ({ id: letter, letter }));
    return { by: 'SpellRow', form: 'wide', View: () => <SpellRow word="cat" letters={letters} />, play: (hand) => hand.tap('.ds-spell-row__tray button', 2), strikes: [{ part: '.ds-letter__face', at: 'starts' }] };
  },
  async 'object-found'() {
    const { HiddenObject } = await import('../../../../packages/react/src/HiddenObject/HiddenObject.tsx');
    const objects = [
      { id: 'sun', text: 'sun', x: 0.585, y: 0.075, width: 0.112, height: 0.185 },
      { id: 'teapot', text: 'teapot', x: 0.045, y: 0.68, width: 0.065, height: 0.14 },
    ];
    return {
      by: 'HiddenObject',
      form: 'wide',
      View: () => <HiddenObject label="Find the objects" scene="istanbul" alt="A ferry by the sea. A tea stand." objects={objects} />,
      before: (hand) => hand.tap('.ds-hidden-object__item'),
      play: (hand) => hand.tap('.ds-hidden-object__item'),
      strikes: [
        { part: '.ds-hidden-object__ring', at: 'lands' },
        { part: '.ds-hidden-object__mark', at: 'lands' },
      ],
    };
  },
  async listen() {
    const [{ AudioButton }, { silentAudio }] = await Promise.all([import('../../../../packages/react/src/AudioButton/AudioButton.tsx'), import('../media/demo-sound.ts')]);
    const word = silentAudio(1.2);
    const View = () => (
      <AppProvider createAudio={word}>
        <AudioButton size="xl" text="umbrella" source="umbrella.mp3" />
      </AppProvider>
    );
    return { by: 'AudioButton', View, play: (hand) => hand.press('.ds-audio-button__press'), strikes: [] };
  },
  'your-turn': speechScene(undefined),
  recorded: speechScene(async (hand) => {
    hand.tap('.ds-speak-button__press');
    await hand.wait(1200);
  }),
  'switch-on': switchScene(false),
  'switch-off': switchScene(true),
  async danger() {
    const [{ AlertDialog }, { OverlayPreview }] = await Promise.all([import('../../../../packages/react/src/AlertDialog/AlertDialog.tsx'), import('../../../../packages/react/src/OverlayPreview/OverlayPreview.tsx')]);
    const View = () => (
      <OverlayPreview>
        <AlertDialog open onOpenChange={nothing} title="Delete Class 4B?" description="Its reports are deleted too. This cannot be undone." confirmLabel="Delete class" cancelLabel="Keep class" onConfirm={nothing} />
      </OverlayPreview>
    );
    return { by: 'AlertDialog', form: 'wide', audience: 'adult', View, play: (hand) => hand.press('.ds-alert-dialog__confirm'), strikes: [{ part: '.ds-alert-dialog__confirm', at: 'lands' }] };
  },
  'character-hello': characterScene('hello'),
  'character-correct': characterScene('correct'),
  'character-not-yet': characterScene('not-yet'),
  'character-found': characterScene('found'),
  'character-think': characterScene('think'),
  'character-rest': characterScene('rest'),
  'character-jump': characterScene('jump'),
  'character-high-five': characterScene('high-five'),
  'character-walk': characterScene('walk'),
  async 'app-open'() {
    const { AppOpening } = await import('../../../../packages/react/src/AppOpening/AppOpening.tsx');
    return {
      by: 'AppOpening',
      form: 'phone',
      View: ({ on }) => on && <AppOpening onFinish={nothing} />,
      strikes: [
        { part: '.ds-app-opening__emblem', at: 'presses' },
        { part: '.ds-app-opening__letter:first-child', at: 'lands' },
        { part: '.ds-app-opening__letter:last-child', at: 'lands' },
      ],
    };
  },
  signature: signatureScene,
  'signature-short': signatureScene,
};
/* eslint-enable ds/no-deep-import */

const loaded = new Map<MomentName, Promise<Scene>>();
const sceneOf = (moment: MomentName) => {
  const scene = loaded.get(moment) ?? scenes[moment]();
  loaded.set(moment, scene);
  return scene;
};

/* ---------- Oynatma ---------- */

const pressIn = (tokenValue('motion.press-in') as { duration: number }).duration;
const handOn = (stage: HTMLElement): Hand => {
  const part = (selector: string, index = 0) => stage.querySelectorAll<HTMLElement>(selector)[index];
  // Sahnenin saatiyle bekler: yavaş oynatınca parmak da yavaşlar.
  const wait = (ms: number) => new Promise<void>((done) => window.setTimeout(done, ms));
  return {
    wait,
    tap: (selector, index) => part(selector, index)?.click(),
    async press(selector, index) {
      const target = part(selector, index);
      const face = target?.closest('.ds-press');
      face?.setAttribute('data-pressed', '');
      await wait(pressIn);
      face?.removeAttribute('data-pressed');
      target?.click();
    },
    slide(selector, value) {
      const input = part(selector);
      // React alanın değerini izler: değer onun arkasından yazılır ki olayı değişiklik saysın.
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(input, String(value));
      input?.dispatchEvent(new Event('input', { bubbles: true }));
    },
  };
};

/** Hareket azaltılmış mı? Araç çubuğu da cihaz da ister; ikisi de hareketin süresini sıfırlar. */
const isStill = (stage: HTMLElement) => parseFloat(getComputedStyle(stage.querySelector('.doc-live')!).getPropertyValue('--ds-motion-place')) === 0;

/** Çizimler inmiş, doğuş hareketleri bitmiş olur: sahnede yalnızca anın kendisi kıpırdar. */
async function calm(stage: HTMLElement, signal: AbortSignal) {
  await document.fonts.ready;
  await frame();
  const waits = () => stage.querySelector('.ds-art:not([data-ready])') || [...stage.querySelectorAll('img')].some((image) => !image.complete);
  for (let round = 0; waits() && round < 240 && !signal.aborted; round++) await frame();
  for (const animation of stage.getAnimations({ subtree: true })) if (ends(animation)) animation.finish();
  await frame();
  await frame();
}

/** Sahnede bir şey değişince, o ana kadar başlamış yeni hareketleri birer kez verir. */
function watch(stage: HTMLElement, outside: string | undefined, onChange: (fresh: readonly Animation[]) => void): () => void {
  const seen = new Set<Animation>();
  const isOurs = (animation: Animation) => {
    const { target } = animation.effect as KeyframeEffect;
    return target !== null && (stage.contains(target) || (outside !== undefined && target.closest(outside) !== null));
  };
  const observer = new MutationObserver(() => {
    const fresh = document.getAnimations().filter((animation) => !seen.has(animation) && isOurs(animation));
    fresh.forEach((animation) => seen.add(animation));
    onChange(fresh);
  });
  observer.observe(outside ? document.body : stage, { subtree: true, childList: true, attributes: true, characterData: true });
  return () => observer.disconnect();
}

interface Run {
  stage: HTMLElement;
  scene: Scene;
  moment: MomentName;
  start: () => void;
  /** Bileşen bir an isteyince çalışır. */
  heard: { on?: ((name: MomentName, length: number) => void) | undefined };
  signal: AbortSignal;
}

/** Anı sessizce oynatır, izini okur. Yarıda kesildiyse boş döner. */
async function measure({ stage, scene, moment, start, heard, signal }: Run, patient: boolean): Promise<Trace | null> {
  const clock = takeClock(1);
  const life = new AbortController();
  const [bars, hits, asks]: [Bar[], number[], number[]] = [[], [], []];
  const ending = new Map<Animation, number>();
  const left = scene.strikes.map((strike) => ('part' in strike ? (strike.count ?? 1) : 0));
  let last = scene.least ?? 400;
  /** Anın sesi ve titreşimi biter. Sonra başlayan hareket başka bir işindir: konuşurken oynayan ses çubukları. */
  let over = Infinity;
  let spoiled = false;

  // Karakterin çizimi Lottie'dir, `getAnimations` onu görmez: çizildiği an okunur, süresi ve vuruşu hareketin kendisindedir.
  const characters = new Map<string, { began: number; before: Element | null; drawn: boolean }>();
  const follow = () => {
    for (const holder of stage.querySelectorAll<HTMLElement>('.ds-character-stage')) {
      const motion = holder.dataset.motionName as CharacterMotion;
      if (motion === 'breathe') continue;
      const layers = holder.querySelector('.ds-character-stage__motion')!;
      const one = characters.get(motion) ?? { began: clock.now(), before: layers.lastElementChild, drawn: false };
      characters.set(motion, one);
      if (one.drawn || holder.dataset.playing === undefined || layers.children.length !== 1 || layers.firstElementChild === one.before) continue;
      one.drawn = true;
      console.debug('DBG drawn', motion, one.began, clock.now());
      // Çizimi oynatan parça ilk seferde ağdan gelir. Gerçek kullanım hazır hâlidir: ölçü baştan alınır.
      if (!patient && clock.now() - one.began > late) spoiled = true;
      const { cues, duration } = characterMotions[motion];
      // Çizim ilk vuruşundan önce geldiyse hareket o kadar ileriden başlar: başı yine istendiği andır.
      const from = clock.now() - one.began < cues[0]! ? one.began : clock.now();
      const main = scene.strikes.some((strike) => 'motion' in strike && strike.motion === motion);
      bars.push({ from, to: from + duration, main });
      if (main) hits.push(...cues.map((cue) => from + cue));
      last = Math.max(last, from + duration);
    }
  };
  const unwatch = watch(stage, scene.outside, (fresh) => {
    const at = clock.now();
    if (at > over) return;
    const moving = new Map<Element, Animation[]>();
    for (const animation of fresh) {
      if (!ends(animation)) continue;
      const { target, pseudoElement } = animation.effect as KeyframeEffect;
      const main = !pseudoElement && scene.strikes.some((strike) => 'part' in strike && target!.matches(strike.part));
      const [from, to] = [at + delayOf(animation), at + endOf(animation)];
      ending.set(animation, to);
      last = Math.max(last, to);
      bars.push({ from, to, main, part: `${(target as HTMLElement).getAttribute('class')}${pseudoElement ?? ''}` } as Bar);
      if (main) moving.set(target!, [...(moving.get(target!) ?? []), animation]);
    }
    scene.strikes.forEach((strike, index) => {
      if (!('part' in strike)) return;
      for (const [element, animations] of moving) {
        if (strike.at === 'appears' || left[index]! <= 0 || !element.matches(strike.part)) continue;
        left[index]! -= 1;
        hits.push(at + (strike.at === 'starts' ? Math.min(...animations.map(delayOf)) : poseBeat(element, animations, strike.at)));
      }
      if (strike.at === 'appears' && left[index]! > 0 && stage.querySelector(strike.part)) {
        left[index]! -= 1;
        hits.push(at);
      }
    });
    follow();
  });
  // Bitiş olayı bir sonraki karede gelir; bileşenin sıradaki işi hareketin kendi bitişinden sayılır.
  const ended = ({ target }: Event) => {
    const due = [...ending].filter(([animation]) => (animation.effect as KeyframeEffect).target === target && animation.playState === 'finished').map(([, end]) => end);
    if (due.length) clock.set(Math.max(...due));
  };
  for (const name of ['animationend', 'transitionend']) document.addEventListener(name, ended, { capture: true, signal: life.signal });
  // Dokunuş bileşenin hareketini yarıda keser: ölçü baştan alınır.
  for (const name of ['pointerdown', 'keydown']) window.addEventListener(name, () => (spoiled = true), { capture: true, signal: life.signal });
  console.debug('DBG measure', moment);
  heard.on = (name, length) => {
    console.debug('DBG ask', name, clock.now(), length, new Error().stack?.split('\n').slice(2, 7).map((l) => l.trim().replace(/\(http.*\/([^/]+)\)/, '($1)')).join(' < '));
    if (name !== moment) return;
    asks.push(clock.now());
    if (length) over = Math.max(over === Infinity ? 0 : over, clock.now() + length + near);
    last = Math.max(last, clock.now() + length);
  };
  const waits = !isStill(stage) && hasCharacter && scene.strikes.some((strike) => 'motion' in strike);
  const isDrawn = () => [...characters.values()].some(({ drawn }) => drawn);
  try {
    start();
    while (!signal.aborted && !spoiled && (clock.now() < last || (waits && !isDrawn() && clock.now() < longestWait))) await frame();
  } finally {
    unwatch();
    life.abort();
    heard.on = undefined;
    clock.leave();
  }
  if (signal.aborted || spoiled) return null;

  const lead = Math.min(...bars.map(({ from }) => from), ...asks);
  const from = (at: number) => Math.round(at - lead);
  const audible = sounds.get(moment)?.audible ?? 0;
  const main = bars.filter((bar) => bar.main);
  const shown = main.length ? main : bars;
  // Şerit vuruşu veren parçayla ve sesle biter. Ondan uzun süren sakin hareketler kenardan taşar.
  const end = Math.max(...shown.map(({ to }) => from(to)), ...asks.map((at) => from(at) + audible), 1);
  return {
    bars: bars.map((bar) => ({ ...bar, from: from(bar.from), to: from(bar.to) })),
    hits: hits.map(from).sort((a, b) => a - b),
    asks: asks.map(from),
    lead,
    end,
  };
}

/* ---------- Ses ---------- */

interface Wave {
  /** Dalganın dış çizgisi. Eni 0-`points`, boyu 0-2. */
  path: string;
  notes: readonly number[];
}
const points = 360;
const waves = new Map<string, Promise<Wave>>();

/** Notanın dalgada yükselmeye başladığı yer, ms. Bildirilen yerinin iki yanında aranır. */
function onset(data: Float32Array, rate: number, beat: number): number {
  const loud = (ms: number) => {
    const from = Math.round((ms * rate) / 1000);
    let sum = 0;
    for (let i = Math.max(0, from); i < from + (rate * 3) / 1000; i++) sum += (data[i] ?? 0) ** 2;
    return Math.sqrt(sum);
  };
  const first = Math.max(-3, beat - near);
  const levels = Array.from({ length: beat + near - first + 1 }, (_, index) => loud(first + index));
  let foot = 0;
  let best = { foot: 0, rise: 0 };
  levels.forEach((level, index) => {
    if (level < levels[foot]!) foot = index;
    if (level - levels[foot]! > best.rise) best = { foot, rise: level - levels[foot]! };
  });
  const at = levels.findIndex((level, index) => index >= best.foot && level >= levels[best.foot]! + best.rise * 0.2);
  // Pencere üç ms ileriyi de duyar.
  return Math.max(0, first + at + (at > best.foot ? 2 : 0));
}

/** Dosya yalnızca anı seçilince iner. Tarayıcının kendisi çözer. */
async function decode(file: string, { audible, beats = [0] }: Sound): Promise<Wave> {
  // Oynatıcının okuduğu verinin kendisi: dosya bir kez iner.
  // eslint-disable-next-line ds/no-deep-import
  const { soundFiles } = (await import('../../../../packages/player/generated/files.js')) as { soundFiles: Record<string, () => Promise<{ default: string }>> };
  const { default: text } = await soundFiles[file]!();
  const bytes = Uint8Array.from(atob(text), (letter) => letter.charCodeAt(0));
  const buffer = await new OfflineAudioContext(1, 1, 48_000).decodeAudioData(bytes.buffer);
  const data = buffer.getChannelData(0);
  const width = (audible * buffer.sampleRate) / 1000 / points;
  const peaks = Array.from({ length: points }, (_, index) => {
    let peak = 0;
    for (let i = Math.floor(index * width); i < (index + 1) * width; i++) peak = Math.max(peak, Math.abs(data[i] ?? 0));
    return peak;
  });
  const most = Math.max(...peaks, 0.001);
  // Kök alınır: sönen kuyruk da görünür.
  const heights = peaks.map((peak) => +Math.sqrt(peak / most).toFixed(3));
  const side = (sign: 1 | -1) => heights.map((height, index) => `${index + 0.5} ${+(1 - sign * height).toFixed(3)}`);
  return { path: `M${side(1).join('L')}L${side(-1).reverse().join('L')}Z`, notes: beats.map((beat) => onset(data, buffer.sampleRate, beat)) };
}
const waveOf = (moment: MomentName, turn: number): Promise<Wave | undefined> => {
  const sound = sounds.get(moment);
  if (!sound) return Promise.resolve(undefined);
  const file = sound.files[turn % sound.files.length]!.replace(/^.*\/|\.\w+$/g, '');
  const wave = waves.get(file) ?? decode(file, sound);
  waves.set(file, wave);
  return wave;
};

/* ---------- Karşılaştırma ---------- */

/** Üç kanalın aynı ana düşen vuruşları. */
interface Meeting {
  image: readonly number[];
  sound: readonly number[];
  haptic: readonly number[];
  /** Aralarındaki en büyük fark, ms. Karşılaştıracak ikinci kanal yoksa boştur. */
  gap: number | undefined;
}
const nearest = (at: number, list: readonly number[]) => (list.length ? list.reduce((best, one) => (Math.abs(one - at) < Math.abs(best - at) ? one : best)) : undefined);
/**
 * Görüntünün her vuruşu, ona en yakın nota ve titreşimle karşılaştırılır. Bir vuruş yalnızca en yakınındakinindir:
 * dokunuştaki tık, sonradan gelen işaretin sayılmaz; o da kendi notasıyla ölçülür.
 */
function meet({ hits, asks }: Trace, notes: readonly number[], beats: readonly Beat[]): Meeting {
  const heard = asks.flatMap((ask) => notes.map((note) => ask + note));
  const felt = asks.flatMap((ask) => beats.map(([at]) => ask + at));
  const gaps: number[] = [];
  const rows = (hits.length ? hits : (heard.length ? heard : felt).slice(0, 1)).map((goal) => {
    const note = nearest(goal, heard);
    const sound = note !== undefined && (!hits.length || nearest(note, hits) === goal) ? [note] : [];
    const haptic = felt.filter((beat) => [goal, ...sound].includes(nearest(beat, [...hits, ...heard, goal])!)).slice(0, 1);
    const all = [...(hits.length ? [goal] : []), ...sound, ...haptic];
    if (all.length > 1) gaps.push(Math.max(...all) - Math.min(...all));
    return { image: hits.length ? [goal] : [], sound, haptic };
  });
  if (hits.length + heard.length) gaps.push(...felt.map((beat) => Math.abs(beat - nearest(beat, [...hits, ...heard])!)));
  const all = (part: 'image' | 'sound' | 'haptic') => rows.flatMap((row) => row[part]);
  return { image: all('image'), sound: all('sound'), haptic: all('haptic'), gap: gaps.length ? Math.max(...gaps) : undefined };
}
const listed = (numbers: readonly number[]) => numbers.join(', ').replace(/, (\d+)$/, ' ve $1');

/* ---------- Ekran ---------- */

export interface StudioSound {
  /** Sayfanın sesini ilk dokunuşta açar, anın dosyasını indirir. */
  load(moment: MomentName): Promise<void>;
  /** Anı duyurur, süresini verir. */
  play(moment: MomentName): number;
  stop(): void;
  /** Kaçıncı çalış? Aynı anın çeşitleri sırayla döner. */
  turn(moment: MomentName): number;
}

type Mode = 'measure' | 'play' | 'slow';
interface Shown {
  moment: MomentName;
  scene: Scene;
  turn: number;
  on: boolean;
}

export function Studio({ sound, busy }: { sound: StudioSound; /** Listeden bir ses çalıyor: sahne susar. */ busy: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const wide = useWide(box, 600);
  const { motion } = useDocGlobals();
  const [device, setDevice] = useState<Device>('ios');

  // Seçilen an adrese yazılır. Adres değişince de o an seçilir.
  const linked = /^studyo=(.+)$/.exec(useHash())?.[1] as MomentName | undefined;
  const [link, setLink] = useState<MomentName>();
  const [moment, setMoment] = useState(opening);
  if (linked !== link) {
    setLink(linked);
    if (linked && moments.includes(linked)) setMoment(linked);
  }

  const [shown, setShown] = useState<Shown>();
  const [strips, setStrips] = useState<{ moment: MomentName; trace: Trace; wave: Wave | undefined; scene: Scene }>();
  const [phase, setPhase] = useState<Mode | 'ready' | 'failed'>('measure');
  /** Şeritlerin çizgisi yürüyor mu? Sahnenin ilk karesiyle aynı anda başlar. */
  const [going, setGoing] = useState<'play' | 'slow'>();
  const heard = useRef<Run['heard']>({});
  const life = useRef<AbortController>(undefined);
  const turns = useRef(0);
  const [recorder] = useState(() => createRecorder());
  const [player] = useState<Player>(() => ({
    play(name) {
      const length = recorder.play(name);
      heard.current.on?.(name, length);
      return length;
    },
    stop: () => recorder.stop(),
  }));

  /** Sahneyi baştan kurar, andan önceki hâline getirir. Dönen işlev anı başlatır. */
  const set = async (scene: Scene, signal: AbortSignal) => {
    recorder.stop();
    const next = { moment, scene, turn: ++turns.current, on: false };
    flushSync(() => setShown(next));
    await calm(stage.current!, signal);
    if (scene.before && !signal.aborted) {
      await scene.before(handOn(stage.current!));
      await calm(stage.current!, signal);
    }
    return () => {
      if (scene.still) player.play(moment);
      else if (scene.play) void scene.play(handOn(stage.current!));
      else flushSync(() => setShown({ ...next, on: true }));
    };
  };
  const run = async (mode: Mode) => {
    life.current?.abort();
    const { signal } = (life.current = new AbortController());
    setPhase(mode);
    setGoing(undefined);
    try {
      const ready = mode === 'play' ? sound.load(moment) : pause(mode === 'measure' ? pressIn : 0, signal);
      await ready;
      if (signal.aborted) return;
      const [scene, wave] = await Promise.all([sceneOf(moment), waveOf(moment, sound.turn(moment))]);
      let trace = mode === 'measure' || strips?.moment !== moment ? null : strips.trace;
      for (let round = 1; !trace; round++) {
        const start = await set(scene, signal);
        if (signal.aborted) return;
        trace = await measure({ stage: stage.current!, scene, moment, start, heard: heard.current, signal }, round > 2);
        if (signal.aborted) return;
      }
      setStrips({ moment, trace, wave, scene });
      if (mode === 'measure') return setPhase('ready');

      const start = await set(scene, signal);
      // Göz önce duran hâli görür.
      await pause(timing.characterBreath, signal);
      if (signal.aborted) return;
      const speed = mode === 'slow' ? slow : 1;
      const clock = mode === 'slow' ? takeClock(slow) : undefined;
      const unwatch = clock && watch(stage.current!, scene.outside, (fresh) => fresh.forEach((animation) => animation.updatePlaybackRate(slow)));
      if (mode === 'play') heard.current.on = (name) => name === moment && sound.play(name);
      flushSync(() => setGoing(mode));
      start();
      await pause((trace.lead + trace.end) / speed, signal);
      unwatch?.();
      clock?.leave();
      heard.current.on = undefined;
      if (signal.aborted) return;
      setGoing(undefined);
      setPhase('ready');
    } catch {
      if (!signal.aborted) setPhase('failed');
    }
  };
  const stop = () => {
    life.current?.abort();
    sound.stop();
    setGoing(undefined);
    setPhase('ready');
  };
  const pick = (next: MomentName) => {
    sound.stop();
    setMoment(next);
    setHash(`studyo=${next}`);
  };

  // Sahne ve ses ancak göründüklerinde iner. An ya da hareket ayarı değişince ölçü yenilenir.
  const enter = useEffectEvent(() => void run('measure'));
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some(({ isIntersecting }) => isIntersecting)) return;
      observer.disconnect();
      enter();
    });
    observer.observe(stage.current!);
    return () => {
      observer.disconnect();
      life.current?.abort();
    };
  }, [moment, motion]);
  const hush = useEffectEvent(() => (phase === 'play' || phase === 'slow') && stop());
  useEffect(() => {
    if (busy) hush();
  }, [busy]);

  const now = strips?.moment === moment ? strips : undefined;
  const beats = beatsOf(moment, device);
  const meeting = now && meet(now.trace, now.wave?.notes ?? [], beats);
  return (
    <div className="doc-studio" ref={box} data-phase={phase}>
      <pre>{JSON.stringify({ moment, now: now?.trace, notes: now?.wave?.notes, beats, meeting, wide, going })}</pre>
      <div ref={stage} className="doc-studio__stage" inert>
        <Live audience={shown?.scene.audience} bare>
          <PlayerContext value={player}>{shown && <div className="doc-studio__scene" data-form={shown.scene.form}><shown.scene.View key={shown.turn} on={shown.on} /></div>}</PlayerContext>
        </Live>
      </div>
      <Button icon={phase === 'play' ? StopIcon : PlayIcon} onPress={() => (phase === 'play' ? stop() : void run('play'))}>{phase === 'play' ? 'Durdur' : 'Oynat'}</Button>
      <Button icon={SlowIcon} variant="secondary" onPress={() => void run('slow')}>Yavaş oynat</Button>
      <SegmentedControl label="Cihaz" hideLabel size="sm" options={devices} value={device} onChange={(value) => setDevice(value as Device)} />
      <Button variant="secondary" onPress={() => pick('stamp')}>x</Button>
    </div>
  );
}
