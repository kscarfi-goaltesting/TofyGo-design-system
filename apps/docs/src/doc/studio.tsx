import { useEffect, useEffectEvent, useId, useLayoutEffect, useRef, useState, type ComponentType, type CSSProperties, type KeyboardEvent, type Ref, type RefObject } from 'react';
import { flushSync } from 'react-dom';
import { hasCharacter } from '@ds/brand';
import { isCharacterPose, PlayerContext, skillNames, timing, useAnswerFlow, useSpeech, type CharacterMotion, type MomentName, type Player } from '@ds/core';
import { CheckCircleIcon, PlayIcon, SlowIcon, StopIcon } from '@ds/icons';
import { characterMotions, loadCharacterMotion, loadCharacterStill } from '@ds/motion';
import manifest from '@ds/player/manifest.json';
import { createRecorder } from '@ds/player/recorder';
import { AppProvider, Button, CopyButton, Icon, SegmentedControl, Select, Stack } from '@ds/react';
import { repository } from '../../../../docs/yayin.json';
import { kebab } from '../kebab.ts';
import { hashNow, pageId, setHash, useHash } from './anchor.ts';
import { DocLink } from './layout.tsx';
import { tokenValue } from './motion.tsx';
import { useDocGlobals } from './scope.tsx';
import { Live } from './story.tsx';
import { pageUrl } from './urls.ts';
import './studio.css';

/** Görüntünün, sesin ve titreşimin vuruşları arasında kabul edilen en büyük fark, ms. */
const near = 25;
const slow = 0.25;
const phoneCard = `${repository}/blob/main/docs/son-tur/titresim-deneme-karti.md`;
/** Anın paylaşılan adresi. Sayfa o anla açılır. */
const addressOf = (moment: MomentName) => new URL(pageUrl(pageId(), `studyo=${moment}`), window.location.href).href;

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
  // Karakteri olmayan markada bu anların sahnesi de yoktur.
  ...(hasCharacter
    ? [{ name: 'Tofy', moments: ['character-hello', 'character-correct', 'character-not-yet', 'character-found', 'character-think', 'character-rest', 'character-jump', 'character-high-five', 'character-walk'] } as const]
    : []),
  { name: 'Açılış ve imza', moments: ['app-open', 'signature', 'signature-short'] },
];
const moments = groups.flatMap((group) => group.moments);
const opening: MomentName = 'correct';

interface Sound {
  name: string;
  files: string[];
  /** Duyulan süre. `from` verildiyse oradan sayılır: öncesinde ses ancak hazırlanır. */
  audible: number;
  from?: number;
  beats?: number[];
  when: string;
}
const sounds = new Map((manifest.sounds as Sound[]).map((sound) => [sound.name, sound]));
/** Sesin duyulan son noktası, ms. Dosya bundan sonra yalnızca söner. */
const lastOf = (sound?: Sound) => (sound ? (sound.from ?? 0) + sound.audible : 0);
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
const beatsOf = (moment: MomentName, device: Device, skip = 0): readonly Beat[] => (feels[(manifest.haptics.moments as Record<string, string>)[moment] ?? '']?.[device] ?? []).map(([at, how]) => [at - skip, how] as const);
/** Hareket azaltılınca an ilk vuruşundan başlar; oynatıcı da böyle çalar. */
const firstOf = (moment: MomentName): number => {
  const sound = sounds.get(moment);
  const first = Math.min(sound ? (sound.beats?.[0] ?? 0) : Infinity, beatsOf(moment, 'ios')[0]?.[0] ?? Infinity);
  return first === Infinity ? 0 : first;
};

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
const native = {
  setTimeout: window.setTimeout.bind(window),
  clearTimeout: window.clearTimeout.bind(window),
  setInterval: window.setInterval.bind(window),
  clearInterval: window.clearInterval.bind(window),
  requestAnimationFrame: window.requestAnimationFrame.bind(window),
};
const frame = () => new Promise<number>((done) => native.requestAnimationFrame(done));
const pause = (ms: number, signal: AbortSignal) =>
  new Promise<void>((done) => {
    const timer = native.setTimeout(done, ms);
    signal.addEventListener('abort', () => (native.clearTimeout(timer), done()), { once: true });
  });

const endOf = (animation: Animation) => Number(animation.effect!.getComputedTiming().endTime);
const delayOf = (animation: Animation) => animation.effect!.getComputedTiming().delay ?? 0;

interface StageClock {
  now(): number;
  leave(): void;
}
interface ClockOptions {
  /** Hangi parçaların hareketi bu saatle yürür? */
  owns: (element: Element) => boolean;
  speed?: number;
  /** Saat her olayda durur, çizim yetişince yürür: ölçü makinenin yoğunluğundan etkilenmez. */
  exact?: boolean;
  onStart?: (fresh: readonly Animation[]) => void;
}
/** Bir olayın ardından bu kadar kare beklenir: React çizer, tarayıcı bitiş olayını yollar. */
const settling = 2;

/**
 * Sahnenin saati. Bileşen saati her seferinde sorar ve bekler; sahne oynarken cevabı burası verir.
 * Zamanlayıcı, kare ve hareket tek yerden yürür: yavaşta hepsi birlikte yavaşlar, ölçüde sıraları hiç bozulmaz.
 */
function takeClock({ owns, speed = 1, exact = false, onStart }: ClockOptions): StageClock {
  const [day, start] = [Date.now(), performance.now()];
  const { setTimeout, clearTimeout, setInterval, clearInterval, requestAnimationFrame } = window;
  const before = { setTimeout, clearTimeout, setInterval, clearInterval, requestAnimationFrame };
  const timers = new Map<number, { due: number; every?: number; rang?: boolean; run: () => void }>();
  const moving = new Map<Animation, number>();
  const known = new WeakSet(document.getAnimations());
  let at = 0;
  let last = start;
  let hold = 0;
  let isOn = true;

  const collect = () => {
    const fresh: Animation[] = [];
    for (const animation of document.getAnimations()) {
      const { target } = animation.effect as KeyframeEffect;
      if (known.has(animation) || !target || !owns(target)) continue;
      known.add(animation);
      moving.set(animation, at);
      animation.pause();
      animation.currentTime = 0;
      fresh.push(animation);
    }
    onStart?.(fresh);
  };
  const observer = new MutationObserver(collect);
  observer.observe(document.body, { subtree: true, childList: true, attributes: true, characterData: true });

  const step = (stamp: number) => {
    if (!isOn) return;
    native.requestAnimationFrame(step);
    const passed = Math.max(0, stamp - last) * speed;
    last = stamp;
    if (hold > 0) return void (hold -= 1);
    const goal = at + passed;
    const events = [...[...timers.values()].map(({ due }) => due), ...[...moving].map(([animation, from]) => from + endOf(animation))];
    const next = exact ? Math.max(at, Math.min(goal, ...events)) : goal;
    if (exact && events.some((event) => event <= next)) hold = settling;
    for (const [id, timer] of [...timers].sort(([, one], [, other]) => one.due - other.due)) {
      if (timer.due > next || !timers.has(id)) continue;
      at = Math.max(at, timer.due);
      if (timer.every) timer.due += timer.every;
      else timers.delete(id);
      timer.run();
    }
    at = next;
    for (const [animation, from] of moving) {
      const over = animation.playState === 'idle' || at - from >= endOf(animation);
      if (over) moving.delete(animation);
      if (!over) animation.currentTime = at - from;
      else if (animation.playState !== 'idle') animation.finish();
    }
  };
  native.requestAnimationFrame(step);

  // Kimliği tarayıcı verir: saat bırakılınca kalan işler kendi vaktinde çalışır, bileşen onları yine silebilir.
  const plan =
    (set: typeof native.setTimeout | typeof native.setInterval, repeats: boolean) =>
    (handler: TimerHandler, ms = 0, ...args: unknown[]) => {
      const run = () => (handler as (...args: unknown[]) => void)(...args);
      const timer = { due: at + Math.max(0, ms), run, ...(repeats && { every: Math.max(1, ms) }), rang: false };
      const id = set(() => (isOn ? (timer.rang = true) : run()), ms / speed);
      timers.set(id, timer);
      return id;
    };
  const forget = (clear: (id?: number) => void) => (id?: number) => {
    timers.delete(id!);
    clear(id);
  };
  Object.assign(window, {
    setTimeout: plan(native.setTimeout, false),
    setInterval: plan(native.setInterval, true),
    clearTimeout: forget(native.clearTimeout),
    clearInterval: forget(native.clearInterval),
    requestAnimationFrame: (run: FrameRequestCallback) => native.requestAnimationFrame(() => run(start + at)),
  });
  const date = Date.now;
  performance.now = () => start + at;
  Date.now = () => day + at;
  return {
    now: () => at,
    leave() {
      isOn = false;
      observer.disconnect();
      Object.assign(window, before);
      Reflect.deleteProperty(performance, 'now');
      Date.now = date;
      for (const animation of moving.keys()) if (animation.playState === 'paused') animation.play();
      // Gerçekte vakti gelmiş ama bu saatte gelmemiş işler.
      for (const { rang, run } of timers.values()) if (rang) run();
    },
  };
}

/* ---------- Görüntü ---------- */

/**
 * Görüntünün vurduğu yer. `starts`: parça kıpırdar. `lands`: yerine varır. `presses`: dibe basar.
 * Karakterin vuruşu hareketinin kendi dosyasında yazılıdır.
 */
type Strike =
  | {
      part: string;
      at: 'starts' | 'lands' | 'presses';
      count?: number;
    }
  | { motion: CharacterMotion };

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
  const whole = way(first);
  // Kalan yol işaretlidir: hızlı gelen parça hedefini iki adım arasında geçse de ilk değdiği yer bulunur.
  const left = (now: typeof last) => ((now.x - last.x) * (first.x - last.x) + (now.y - last.y) * (first.y - last.y)) / whole;
  const there = (now: typeof last) => (whole > 1 ? left(now) <= Math.min(0.5, whole / 40) : (now.scale - last.scale) * Math.sign(first.scale - last.scale) <= 0.002);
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
  /** Hareket azaltılmış: görüntü yerinde belirir. */
  still: boolean;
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
  /** `wide`: bileşen kabını doldurur. `phone`: bütün ekran, bir telefonun içinde. `sheet`: telefonun alt yarısı. */
  form?: 'wide' | 'phone' | 'sheet';
  /** Küçük bileşene yakından, büyüğe sığsın diye uzaktan bakılır. */
  zoom?: number;
  audience?: 'adult';
  /** Andan önce olanlar: ilk kart seçilir, mikrofon açılır. */
  before?: (hand: Hand) => Promise<void> | void;
  /** Anı başlatan dokunuş. Yoksa `on` başlatır. */
  play?: (hand: Hand) => Promise<void> | void;
  strikes: readonly Strike[];
  /** Sahnenin dışında beliren parça. */
  outside?: string;
  /** Sahnenin altında duran bir cümle. */
  note?: string;
  /** Anı bileşen istemez, sayfa ister. */
  alone?: boolean;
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
        <div className="doc-studio__screen">
          <AnswerGroup label="Which one can you ride?" layout="grid" options={question} flow={flow} />
        </div>
        <FeedbackBar kind={flow.feedback} playKey={flow.attempts} hasAudio={false} onAction={flow.proceed} />
      </>
    );
  }
  return {
    by: answer === undefined ? 'AnswerGroup' : 'FeedbackBar',
    View,
    form: answer === undefined ? 'wide' : 'sheet',
    play: (hand) => hand.tap('[role=radio]', choice),
    strikes: [{ part: answer === undefined ? '.ds-state' : '.ds-face-badge__pill', at: 'starts' }],
  };
};
const buttonScene = (variant: 'primary' | 'secondary', label: string) => async (): Promise<Scene> => ({
  by: 'Button',
  zoom: 1.5,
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
  return { by: 'Switch', zoom: 1.5, View: () => <Switch label="Music" defaultChecked={from} />, play: (hand) => hand.tap('input'), strikes: [{ part: '.ds-switch__knob', at: 'lands' }] };
};
const characterScene = (motion: CharacterMotion) => async (): Promise<Scene> => {
  const [{ CharacterStage }] = await Promise.all([import('../../../../packages/react/src/CharacterStage/CharacterStage.tsx'), loadCharacterMotion(motion)]);
  return { by: 'CharacterStage', View: ({ on }) => <CharacterStage key={String(on)} motion={on ? motion : 'breathe'} paused={!on} size="lg" />, strikes: [{ motion }] };
};
const speechScene = (part: string, before?: Scene['before']) => async (): Promise<Scene> => {
  const [{ SpeakButton }, { pretendSpeech }] = await Promise.all([import('../../../../packages/react/src/SpeakButton/SpeakButton.tsx'), import('../media/demo-sound.ts')]);
  function View() {
    const speech = useSpeech({ createSpeech: pretendSpeech });
    return <SpeakButton text="I like cats." phase={speech.phase} level={speech.level} onStart={speech.start} onStop={speech.stop} />;
  }
  return { by: 'SpeakButton', View, ...(before && { before }), play: (hand) => hand.tap('.ds-speak-button__press'), strikes: [{ part, at: 'starts' }] };
};
const signatureScene = async (): Promise<Scene> => {
  const { Logo } = await import('../../../../packages/react/src/Logo/Logo.tsx');
  return { by: 'Logo', View: () => <Logo size="lg" />, strikes: [], alone: true, note: 'Reklamın ve videonun sonunda çalar.' };
};

const scenes: Record<MomentName, () => Promise<Scene>> = {
  tap: buttonScene('secondary', 'Show the map'),
  press: buttonScene('primary', 'Start'),
  select: answerScene(0),
  async back() {
    const { PageHeader } = await import('../../../../packages/react/src/PageHeader/PageHeader.tsx');
    return {
      by: 'PageHeader',
      zoom: 1.5,
      View: () => <PageHeader title="My passport" onBack={nothing} />,
      play: (hand) => hand.press('.ds-page-header__back button'),
      strikes: [{ part: '.ds-icon-button', at: 'lands' }],
    };
  },
  async step() {
    const { Slider } = await import('../../../../packages/react/src/Slider/Slider.tsx');
    return {
      by: 'Slider',
      form: 'wide',
      View: () => <Slider label="Daily goal" min={5} max={30} step={5} defaultValue={10} />,
      play: (hand) => hand.slide('input', 15),
      strikes: [{ part: '.ds-slider__rail', at: 'starts' }],
    };
  },
  hold: async () => ({ View: () => null, strikes: [], alone: true, note: 'Basılı tutunca açılan menü yalnızca telefondadır.' }),
  async 'screen-change'() {
    const [{ ScreenTransition }, { Surface }, { QuestionHeader }, { AnswerGroup }] = await Promise.all([
      import('../../../../packages/react/src/ScreenTransition/ScreenTransition.tsx'),
      import('../../../../packages/react/src/Surface/Surface.tsx'),
      import('../../../../packages/react/src/QuestionHeader/QuestionHeader.tsx'),
      import('../../../../packages/react/src/AnswerGroup/AnswerGroup.tsx'),
    ]);
    const screens = [
      { question: 'Where is the red bus?', answers: ['At the station', 'By the river', 'In the park'] },
      { question: 'What does Mia buy?', answers: ['A warm scarf', 'A blue ticket', 'Some bread'] },
    ] as const;
    return {
      by: 'ScreenTransition',
      form: 'phone',
      View({ on }) {
        const { question, answers } = screens[Number(on)]!;
        return (
          <ScreenTransition screenKey={question}>
            <Surface tone={on ? 'calm' : 'page'} fill>
              <Stack gap="lg">
                <QuestionHeader>{question}</QuestionHeader>
                <AnswerGroup label={question} options={answers.map((label) => ({ value: label, label }))} />
              </Stack>
            </Surface>
          </ScreenTransition>
        );
      },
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
    return { by: 'Toast', zoom: 1.5, View, play: (hand) => hand.tap('.ds-button'), strikes: [{ part: '.ds-toasts__hold', at: 'starts' }], outside: '.ds-toasts', note: 'Haber sayfanın üstünde belirir.' };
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
    return { by: 'InkCounter', zoom: 1.5, View: ({ on }) => <InkCounter size="lg" value={on ? 27 : 24} />, strikes: [{ part: '.ds-ink-counter__drop', at: 'lands' }] };
  },
  async stamp() {
    const [{ Stamp }, { loadPrintedStamp }] = await Promise.all([import('../../../../packages/react/src/Stamp/Stamp.tsx'), import('@ds/art')]);
    await loadPrintedStamp('london');
    return { by: 'Stamp', View: ({ on }) => <Stamp size="xl" city="london" state={on ? 'stamped' : 'empty'} animated />, strikes: [{ part: '.ds-stamp__print', at: 'lands' }] };
  },
  async 'task-done'() {
    // Kutlamanın sonunda kalan poz da hazırdır: karakter hareketle poz arasında kaybolmaz.
    const [{ Celebration }] = await Promise.all([import('../../../../packages/react/src/Celebration/Celebration.tsx'), hasCharacter && loadCharacterMotion('stamp'), hasCharacter && loadCharacterStill('correct')]);
    return {
      by: 'Celebration',
      form: 'phone',
      View: ({ on }) => on && <Celebration kind="task" title="You read it all!" stars={3} ink={2} taskNumber={1} onAction={nothing} />,
      strikes: [{ motion: 'stamp' }],
      least: 2200,
    };
  },
  async 'city-done'() {
    const [{ Celebration }, { loadPose, loadPrintedStamp }] = await Promise.all([import('../../../../packages/react/src/Celebration/Celebration.tsx'), import('@ds/art')]);
    await Promise.all([loadPrintedStamp('london'), ...(hasCharacter ? [loadCharacterMotion('jump'), loadCharacterMotion('breathe'), isCharacterPose('london') && loadPose('london')] : [])]);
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
            {on ? (
              <PassportPage title="My passport" stamps={stamps} />
            ) : (
              <Button variant="secondary" fullWidth>
                My passport
              </Button>
            )}
          </Surface>
        </ScreenTransition>
      ),
      strikes: [{ part: '.ds-screen-transition__screen', at: 'starts' }],
    };
  },
  async 'card-flip'() {
    const { FlashCard } = await import('../../../../packages/react/src/FlashCard/FlashCard.tsx');
    return {
      by: 'FlashCard',
      zoom: 0.75,
      View: () => <FlashCard text="umbrella" word="umbrella" back="It keeps you dry in the rain." />,
      play: (hand) => hand.tap('.ds-flash-card__card'),
      strikes: [{ part: '.ds-flip__side', at: 'starts' }],
    };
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
    return {
      by: 'SpellRow',
      form: 'wide',
      zoom: 1.25,
      View: () => <SpellRow word="cat" letters={letters} />,
      play: (hand) => hand.tap('.ds-spell-row__tray button', 2),
      strikes: [{ part: '.ds-letter__face', at: 'lands' }],
    };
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
      zoom: 0.7,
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
  'your-turn': speechScene('.ds-speak-button__press svg *'),
  recorded: speechScene('.ds-speak-button__ring', async (hand) => {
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
  // Ağ koptuysa bir sonraki seçişte yeniden denenir.
  scene.catch(() => loaded.delete(moment));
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
  for (const animation of stage.getAnimations({ subtree: true })) if (Number.isFinite(endOf(animation))) animation.finish();
  await frame();
  await frame();
}

/** Ekran dışındaki karakter oynamaz. Ölçü sayfanın neresinde durulduğuna bağlı kalmasın diye sahnedekiler hep ekranda sayılır. */
function keepSeen(stage: HTMLElement): () => void {
  const own = window.IntersectionObserver;
  window.IntersectionObserver = class extends own {
    override observe(target: Element) {
      if (!stage.contains(target)) super.observe(target);
    }
  };
  return () => void (window.IntersectionObserver = own);
}

const inScene =
  (stage: HTMLElement, { outside }: Scene) =>
  (element: Element) =>
    stage.contains(element) || (outside !== undefined && element.closest(outside) !== null);

interface Drawing {
  wrapper: Element;
  currentRawFrame: number;
  frameRate: number;
  addEventListener: (name: 'enterFrame', listener: () => void) => void;
}
/** Karakterleri çizen oynatıcı, sahnedeki bileşenin kullandığının kendisi. */
const loadDrawings = async () => {
  // eslint-disable-next-line ds/no-deep-import
  const { loadPlayer } = await import('../../../../packages/react/src/internal/lottie-player.ts');
  return (await loadPlayer()) as unknown as { getRegisteredAnimations: () => Drawing[] };
};

interface Run {
  stage: HTMLElement;
  scene: Scene;
  moment: MomentName;
  start: () => void;
  /** Bileşen bir an isteyince çalışır. */
  heard: { on?: ((name: MomentName, length: number) => void) | undefined };
  signal: AbortSignal;
  /** Kaçıncı deneme? */
  round: number;
}

/** Anı sessizce oynatır, izini okur. Yarıda kesildiyse boş döner. */
async function measure({ stage, scene, moment, start, heard, signal, round }: Run): Promise<Trace | undefined> {
  const [bars, hits, asks]: [Bar[], number[], number[]] = [[], [], []];
  const still = isStill(stage);
  const left = scene.strikes.map((strike) => ('part' in strike ? (strike.count ?? 1) : 0));
  const least = scene.least ?? 400;
  let last = least;
  /** Anın sesi ve titreşimi biter, ikisi de yoksa en az süresi dolar. Sonra başlayan hareket başka bir işindir: konuşurken oynayan ses çubukları. */
  let over = Infinity;
  let spoiled = false;

  // Karakterin çizimi Lottie'dir, `getAnimations` onu görmez. Yeri, oynatıcının çizdiği kareden okunur: ses de o kareden sayılır.
  const drawings = scene.strikes.some((strike) => 'motion' in strike) ? await loadDrawings() : undefined;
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
      const { cues, duration, loop } = characterMotions[motion];
      // Çizimi oynatan parça ilk seferde ağdan gelir. Gerçek kullanım hazır hâlidir: ölçü baştan alınır.
      if (clock.now() - one.began > late && round < 3) spoiled = true;
      // Bir kez oynayan hareketin çizimi ilk vuruşundan önce geldiyse hareket o kadar ileriden başlar: başı yine istendiği andır. Döngü hep baştan başlar.
      const from = !loop && clock.now() - one.began < cues[0]! ? one.began : clock.now();
      const main = scene.strikes.some((strike) => 'motion' in strike && strike.motion === motion);
      const bar = { from, to: from + duration, main };
      bars.push(bar);
      last = Math.max(last, bar.to);
      if (!main) continue;
      const ahead = [...cues];
      const drawing = drawings?.getRegisteredAnimations().find(({ wrapper }) => wrapper === layers.firstElementChild);
      drawing?.addEventListener('enterFrame', () => {
        const at = (drawing.currentRawFrame / drawing.frameRate) * 1000;
        if (ahead.length === 0) return;
        bar.from = clock.now() - at;
        bar.to = bar.from + duration;
        last = Math.max(last, bar.to);
        while (ahead.length > 0 && at >= ahead[0]!) hits.push(bar.from + ahead.shift()!);
      });
    }
  };
  const read = (fresh: readonly Animation[]) => {
    // Geç inen çizim, anın sesi bittikten sonra da beklenir: ölçü onunla baştan alınır.
    follow();
    const at = clock.now();
    if (at > over) return;
    const moving = new Map<Element, Animation[]>();
    for (const animation of fresh) {
      const { target, pseudoElement } = animation.effect as KeyframeEffect;
      const [from, to] = [at + delayOf(animation), at + endOf(animation)];
      if (!target || !Number.isFinite(to)) continue;
      const main = !pseudoElement && scene.strikes.some((strike) => 'part' in strike && target.matches(strike.part));
      bars.push({ from, to, main });
      if (main) moving.set(target, [...(moving.get(target) ?? []), animation]);
      last = Math.max(last, to);
    }
    scene.strikes.forEach((strike, index) => {
      if (!('part' in strike)) return;
      for (const [element, animations] of moving) {
        if (left[index]! <= 0) return;
        if (!element.matches(strike.part)) continue;
        left[index]! -= 1;
        hits.push(at + (strike.at === 'starts' ? Math.min(...animations.map(delayOf)) : poseBeat(element, animations, strike.at)));
      }
    });
  };

  const clock = takeClock({ owns: inScene(stage, scene), exact: true, onStart: read });
  const life = new AbortController();
  // Dokunuş bileşenin hareketini yarıda keser: ölçü baştan alınır.
  for (const name of ['pointerdown', 'keydown']) window.addEventListener(name, () => (spoiled = true), { capture: true, signal: life.signal });
  heard.on = (name, length) => {
    if (name !== moment) return;
    asks.push(clock.now());
    over = Math.max(over === Infinity ? 0 : over, clock.now() + (length || least) + near);
    last = Math.max(last, clock.now() + length);
  };
  const isDrawn = () => !hasCharacter || !scene.strikes.some((strike) => 'motion' in strike) || [...characters.values()].some(({ drawn }) => drawn);
  // Bileşen anı istemeden ve karakter çizilmeden bitmez: ikisi de ağdan gelen bir çizimi bekliyor olabilir. Hareket azaltılınca karakter oynamaz, beklenmez.
  const waits = () => !still && (!asks.length || !isDrawn()) && clock.now() < longestWait;
  try {
    start();
    while (!signal.aborted && !spoiled && (clock.now() < last || waits())) await frame();
  } finally {
    heard.on = undefined;
    life.abort();
    clock.leave();
  }
  if (signal.aborted || spoiled) return undefined;

  // Hareket azaltılınca basan ya da inen parça kalmaz: görüntünün vuruşu, son hâlin belirmeye başladığı yerdir. Andan sonra gelen başka bir işindir.
  if (still) {
    const first = Math.min(...bars.map(({ from }) => from));
    const isOurs = bars.length > 0 && first <= Math.min(...asks) + near;
    for (const bar of bars) bar.main = isOurs && bar.from === first;
    hits.splice(0, hits.length, ...(isOurs ? [first] : []));
  }
  const lead = Math.min(...bars.map(({ from }) => from), ...asks);
  const from = (at: number) => Math.round(at - lead);
  const places = (list: readonly number[]) => [...new Set(list.map(from))].sort((a, b) => a - b);
  const ringing = lastOf(sounds.get(moment)) - (still ? firstOf(moment) : 0);
  const main = bars.filter((bar) => bar.main);
  // Şerit vuruşu veren parçayla ve sesle biter. Ondan uzun süren sakin hareketler kenardan taşar.
  const end = Math.max(...(main.length ? main : bars).map(({ to }) => from(to)), ...asks.map((at) => from(at) + ringing), 1);
  return { bars: bars.map((bar) => ({ ...bar, from: from(bar.from), to: from(bar.to) })), hits: places(hits), asks: places(asks), lead, end, still };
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
async function decode(file: string, sound: Sound, skip: number): Promise<Wave> {
  // Oynatıcının okuduğu verinin kendisi: dosya bir kez iner.
  // eslint-disable-next-line ds/no-deep-import
  const { soundFiles } = (await import('../../../../packages/player/generated/files.js')) as {
    soundFiles: Record<string, () => Promise<{ default: string }>>;
  };
  const { default: text } = await soundFiles[file]!();
  const bytes = Uint8Array.from(atob(text), (letter) => letter.charCodeAt(0));
  const buffer = await new OfflineAudioContext(1, 1, 48_000).decodeAudioData(bytes.buffer);
  const data = buffer.getChannelData(0).subarray((skip * buffer.sampleRate) / 1000);
  const width = ((lastOf(sound) - skip) * buffer.sampleRate) / 1000 / points;
  const peaks = Array.from({ length: points }, (_, index) => {
    let peak = 0;
    for (let i = Math.floor(index * width); i < (index + 1) * width; i++) peak = Math.max(peak, Math.abs(data[i] ?? 0));
    return peak;
  });
  const most = Math.max(...peaks, 0.001);
  // Üssü birden küçüktür: sönen kuyruk da görünür.
  const heights = peaks.map((peak) => +((peak / most) ** 0.7).toFixed(3));
  const side = (sign: 1 | -1) => heights.map((height, index) => `${index + 0.5} ${+(1 - sign * height).toFixed(3)}`);
  return { path: `M${side(1).join('L')}L${side(-1).reverse().join('L')}Z`, notes: (sound.beats ?? [0]).map((beat) => onset(data, buffer.sampleRate, beat - skip)) };
}
const waveOf = (moment: MomentName, turn: number, skip = 0): Promise<Wave | undefined> => {
  const sound = sounds.get(moment);
  if (!sound) return Promise.resolve(undefined);
  const file = sound.files[turn % sound.files.length]!.replace(/^.*\/|\.\w+$/g, '');
  const key = `${file} ${skip}`;
  const wave = waves.get(key) ?? decode(file, sound, skip);
  waves.set(key, wave);
  wave.catch(() => waves.delete(key));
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

/* ---------- Şeritler ---------- */

interface Strip {
  moment: MomentName;
  scene: Scene;
  trace: Trace;
  wave: Wave | undefined;
  /** Sesin ve titreşimin atlanan başı, ms. Yalnızca hareket azaltılınca vardır. */
  skip: number;
}
/** Ölçülmüş anlar: yeniden seçilen an beklemeden hazırdır. */
const measured = new Map<MomentName, Strip>();
type Place = CSSProperties & Partial<Record<`--_${string}`, number | string>>;
/** Eksende bir yer. */
const spot = (ms: number, more?: Place): Place => ({ '--_at': ms, ...more });

/** Birlikte kalkanlar tek çubuktur: bir parça hem kayar hem belirir. Süren hareketler alt alta, art arda gelenler aynı satırda durur; vuruşu veren üsttedir. */
function packed(bars: readonly Bar[]): { bar: Bar; row: number }[] {
  const together = new Map<string, Bar>();
  for (const bar of bars) {
    const key = `${bar.main}-${bar.from}`;
    if ((together.get(key)?.to ?? 0) < bar.to) together.set(key, bar);
  }
  const main = (from: number) => together.get(`true-${from}`)?.to ?? 0;
  const drawn = [...together.values()].filter((bar) => bar.main || bar.to > main(bar.from));
  const rows: number[] = [];
  return drawn
    .sort((one, other) => Number(other.main) - Number(one.main) || one.from - other.from)
    .map((bar) => {
      const free = rows.findIndex((end) => end <= bar.from);
      const row = free < 0 ? rows.length : free;
      rows[row] = bar.to;
      return { bar, row };
    });
}

/** Parçanın eni, rem. Yazı iki katına çıkınca yarıya iner: geniş ekran da o zaman dardır. İlk çizimden önce ölçülür. */
function useRems(box: RefObject<HTMLElement | null>): number {
  const [rems, setRems] = useState(0);
  useLayoutEffect(() => {
    const read = () => setRems(Math.floor((box.current?.clientWidth ?? 0) / parseFloat(getComputedStyle(document.documentElement).fontSize)));
    read();
    const observer = new ResizeObserver(read);
    if (box.current) observer.observe(box.current);
    return () => observer.disconnect();
  }, [box]);
  return rems;
}
/** Cetvelin adımı: yuvarlak, sayılar birbirine değmeyecek kadar seyrek. `room`: eksenin eni, rem. */
const stepOf = (end: number, room: number) => [10, 20, 50, 100, 200, 500, 1000].find((step) => end / step <= Math.min(8, room / 4)) ?? 2000;
/** Sığmayan sayı yazılmaz; hepsi alttaki cümlede okunur. */
const spaced = (numbers: readonly number[], end: number, room: number) => numbers.reduce<number[]>((kept, one) => (kept.length && one - kept.at(-1)! < (end * 2.6) / room ? kept : [...kept, one]), []);
/** Eksende bir sayı. Kenardaki dışarı taşmaz: yerini rakamlarının sayısı söyler. */
const figure = (ms: number, text = String(ms)) => ({ style: spot(ms, { '--_chars': text.length }), children: text });

const beatsIn = ({ asks }: Trace, beats: readonly Beat[]) => asks.flatMap((ask) => beats.map(([at, how]) => ({ at: ask + at, force: strengthOf(how) })));
/** Eksenin sonu. Son titreşim de sığar. */
const axisOf = (trace: Trace, beats: readonly Beat[]) => Math.max(shortest, trace.end, ...beatsIn(trace, beats).map(({ at }) => at + longest));
const shortest = 100;

/** Boş kalan şeridin nedeni. */
function emptyOf({ moment, trace: { still, bars, asks } }: Strip, beats: readonly Beat[]) {
  const unasked = (what: string) => (asks.length ? undefined : still ? `Hareket azaltılınca ${what} gelmez` : 'Bileşen bu anı istemedi');
  const sound = moment === 'listen' ? 'Efekt yok, kelimenin kendisi çalar' : 'Bu anın sesi yok';
  return {
    image: bars.length ? undefined : still ? 'Hareket azaltılınca kıpırtı yok' : 'Bu anın hareketi yok',
    sound: !sounds.size ? 'Bu markanın sesi yok' : sounds.has(moment) ? unasked('sesi') : sound,
    haptic: !Object.keys(feels).length ? 'Bu markanın titreşimi yok' : beats.length ? unasked('titreşimi') : 'Bu anın titreşimi yok',
  };
}

interface StripsProps {
  ref: Ref<HTMLDivElement>;
  strip: Strip | undefined;
  meeting: Meeting | undefined;
  beats: readonly Beat[];
  /** Çizgi yürüyor. */
  going: boolean;
}
/** Üç şerit, tek eksen. Çizgi üçünden birlikte geçer, vurduğu yerde işaret basar. Ekran okuyucu bunun yerine alttaki cümleyi okur. */
function Strips({ ref, strip, meeting, beats, going }: StripsProps) {
  const axis = useRef<HTMLDivElement>(null);
  const room = useRems(axis);
  const { trace, wave, moment } = strip ?? {};
  const felt = trace ? beatsIn(trace, beats) : [];
  const end = trace ? axisOf(trace, beats) : shortest;
  const step = stepOf(end, room);
  const lead = trace?.lead ?? 0;
  const bars = packed(trace?.bars ?? []);
  const long = moment ? lastOf(sounds.get(moment)) - strip!.skip : 0;
  const empty = strip && emptyOf(strip, beats);
  const notes = trace && wave ? trace.asks.flatMap((ask) => wave.notes.map((note) => ask + note)) : [];
  const lanes = [
    { name: 'Görüntü', marks: trace?.hits.map((at) => ({ at, force: 1 })) ?? [], met: meeting?.image, none: empty?.image },
    { name: 'Ses', marks: notes.map((at) => ({ at, force: 1 })), met: meeting?.sound, none: empty?.sound },
    { name: 'Titreşim', marks: felt, met: meeting?.haptic, none: empty?.haptic },
  ];
  // Sönük çizim altta durur. Dolusu, çizgiyle birlikte açılan pencerenin içindedir.
  const drawing = (
    <>
      <div className="doc-studio__lane" style={{ '--_rows': Math.max(3, ...bars.map(({ row }) => row + 1)) } as Place}>
        {bars.map(({ bar, row }) => (
          <i key={`${bar.main}-${bar.from}`} className="doc-studio__motion" data-main={bar.main || undefined} style={spot(bar.from, { '--_long': bar.to - bar.from, '--_row': row })} />
        ))}
      </div>
      <div className="doc-studio__lane">
        {wave &&
          trace?.asks.map((ask) => (
            <svg key={ask} className="doc-studio__wave" style={spot(ask, { '--_long': long })} viewBox={`0 0 ${points} 2`} preserveAspectRatio="none">
              <path d={wave.path} />
            </svg>
          ))}
      </div>
    </>
  );
  return (
    <div ref={ref} className="doc-studio__strips" data-going={going || undefined} data-still={trace?.still || undefined} style={{ '--_end': end, '--_lead': lead } as Place} aria-hidden="true">
      <div ref={axis} className="doc-studio__tracks">
        {trace?.hits.map((hit) => (
          <i key={hit} className="doc-studio__near" style={spot(Math.max(0, hit - near), { '--_long': Math.min(end, hit + near) - Math.max(0, hit - near) })} />
        ))}
        <div className="doc-studio__ruler">
          {trace && Array.from({ length: Math.floor(end / step) + 1 }, (_, index) => index * step).map((tick) => <span key={tick} {...figure(tick, tick === 0 ? '0 ms' : undefined)} />)}
        </div>
        <div className="doc-studio__layer" data-soft>
          {drawing}
        </div>
        <div className="doc-studio__window">
          <div className="doc-studio__layer">{drawing}</div>
        </div>
        {lanes.map(({ name, marks, met, none }, index) => (
          <div key={name} className="doc-studio__marks" style={{ '--_lane': index } as Place}>
            {none && <span className="doc-studio__none">{none}</span>}
            {[...new Map(marks.map((mark) => [mark.at, mark])).values()].map(({ at, force }) => (
              <i key={at} className="doc-studio__mark" data-met={met?.includes(at) || undefined} style={spot(at, { '--_force': force })} />
            ))}
            {spaced([...new Set(met)], end, room).map((at) => (
              <span key={at} className="doc-studio__number" {...figure(at)} />
            ))}
          </div>
        ))}
      </div>
      {lanes.map(({ name }, index) => (
        <span key={name} className="doc-studio__label" style={{ '--_lane': index } as Place}>
          {name}
          {name === 'Titreşim' && beats.length > 0 && !empty?.haptic && (
            <i className="doc-studio__phone" style={{ '--_taps': felt.map(({ at }) => `doc-studio-tap var(--ds-motion-place) ${lead + at}ms`).join() } as Place} />
          )}
        </span>
      ))}
    </div>
  );
}

interface VerdictProps {
  phase: Phase;
  strip: Strip | undefined;
  meeting: Meeting | undefined;
  beats: readonly Beat[];
  device: Device;
}
/** Şeritlerin sözü: ölçülen vuruşlar ve aralarındaki fark. */
function Verdict({ phase, strip, meeting, beats, device }: VerdictProps) {
  if (phase === 'failed') return <p role="status">Sahne açılamadı. Başka bir an seçin, sonra buna dönün.</p>;
  if (!strip || !meeting) return <p role="status">Ölçülüyor</p>;
  const { image, sound, haptic, gap } = meeting;
  const empty = emptyOf(strip, beats);
  const struck = [
    { name: 'görüntü', at: image },
    { name: 'ses', at: sound },
    { name: 'titreşim', at: haptic },
  ].filter(({ at }) => at.length);
  const strikes = struck.map(({ name, at }) => `${name} ${listed(at)}`).join(struck.some(({ at }) => at.length > 1) ? '; ' : ', ');
  // Şeritte görünen, cümlede geçmeyen: ekran okuyucuya söylenir.
  const spoken = [
    ...Object.values(empty).map((none) => none && `${none}.`),
    !empty.haptic && `${devices.find(({ value }) => value === device)!.label} titreşimi: ${beats.map(([at, how]) => `${at} ms ${typeof how === 'number' ? `${how} ms uzun` : how}`).join(', ')}.`,
  ];
  return (
    <p role="status" className="doc-studio__verdict" data-gap={gap}>
      {gap !== undefined && gap <= near && <Icon icon={CheckCircleIcon} tone="correct" />}
      <span>
        {strip.trace.still && 'Hareket azaltıldı: son hâl yerinde belirir. '}
        {struck.length > 0 && `${strikes.charAt(0).toLocaleUpperCase('tr')}${strikes.slice(1)}\u00a0ms. `}
        <strong>
          {gap === undefined ? 'Karşılaştıracak ikinci vuruş yok.' : `Aralarındaki en büyük fark ${gap}\u00a0ms, sınır ${near}\u00a0ms.`}
          {gap !== undefined && gap > near && ' Sınır aşılıyor.'}
        </strong>
        <span className="ds-hidden"> {spoken.filter(Boolean).join(' ')}</span>
      </span>
    </p>
  );
}

/* ---------- Ekran ---------- */

/** Sayfanın sesi. Tek yer tutar: ses listesi ya da stüdyo. */
export interface StudioSound {
  /** Sesi alır. Başkası alınca ya da ses durunca `leave` çalışır. */
  take(leave?: () => void): void;
  /** Sesi ilk dokunuşta açar, anın dosyasını indirir. */
  load(moment: MomentName): Promise<void>;
  /** Anı duyurur, süresini verir. `still`: hareket azaltılmış, an ilk vuruşundan başlar. */
  play(moment: MomentName, still: boolean): number;
  /** Kaçıncı çalış? Aynı anın çeşitleri sırayla döner. */
  turn(moment: MomentName): number;
}

type Mode = 'measure' | 'play' | 'slow';
type Phase = Mode | 'ready' | 'failed';

/** Anların listesi. Ok tuşları seçimi taşır. Seçili ana yeniden dokunmak, Boşluk ve Enter onu oynatır. */
function Rail({ value, onPick, onPlay }: { value: MomentName; onPick: (moment: MomentName) => void; onPlay: () => void }) {
  const list = useRef<HTMLDivElement>(null);
  const root = useId();
  useEffect(() => {
    const box = list.current!;
    const chosen = box.querySelector<HTMLElement>('[aria-selected=true]')!;
    if (box.contains(document.activeElement)) chosen.focus({ preventScroll: true });
    // Yalnızca liste kayar, sayfa yerinde durur.
    const { offsetTop: top, offsetHeight: height } = chosen;
    if (top < box.scrollTop || top + height > box.scrollTop + box.clientHeight) box.scrollTop = top - (box.clientHeight - height) / 2;
  }, [value]);
  const move = (event: KeyboardEvent) => {
    const place = moments.indexOf(value);
    const next = { ArrowDown: place + 1, ArrowRight: place + 1, ArrowUp: place - 1, ArrowLeft: place - 1, Home: 0, End: moments.length - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    onPick(moments[(next + moments.length) % moments.length]!);
  };
  return (
    <div ref={list} role="listbox" aria-label="An seçin. Ok tuşları anı değiştirir, Boşluk oynatır." className="doc-studio__rail" onKeyDown={move}>
      {groups.map((group, index) => (
        <div key={group.name} role="group" aria-labelledby={`${root}${index}`}>
          <p id={`${root}${index}`}>{group.name}</p>
          {group.moments.map((moment) => (
            <button key={moment} type="button" role="option" aria-selected={moment === value} tabIndex={moment === value ? 0 : -1} data-moment={moment} onClick={() => (moment === value ? onPlay() : onPick(moment))}>
              {nameOf(moment)}
              <code>{moment}</code>
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}

interface Shown {
  moment: MomentName;
  scene: Scene;
  turn: number;
  on: boolean;
}

export function Studio({ sound }: { sound: StudioSound }) {
  const box = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const lanes = useRef<HTMLDivElement>(null);
  const wide = useRems(box) >= 37;
  const { motion } = useDocGlobals();
  const [device, setDevice] = useState<Device>('ios');

  // Seçilen an adrese yazılır. Adres değişince de o an seçilir.
  const linked = /^studyo=(.+)$/.exec(useHash())?.[1] as MomentName | undefined;
  const [link, setLink] = useState<MomentName>();
  const [moment, setMoment] = useState(opening);
  const [phase, setPhase] = useState<Phase>('measure');
  /** Şeritlerin çizgisi yürüyor mu? Sahnenin ilk karesiyle aynı anda başlar. */
  const [going, setGoing] = useState(false);
  const [strip, setStrip] = useState<Strip>();
  const change = (next: MomentName) => {
    const known = measured.get(next);
    setMoment(next);
    setStrip(known);
    setPhase(known ? 'ready' : 'measure');
    setGoing(false);
  };
  if (linked !== link) {
    setLink(linked);
    if (linked && linked !== moment && moments.includes(linked)) change(linked);
  }

  // Bağlantıyla gelen okur aletin başında karşılanır.
  useEffect(() => {
    if (hashNow().startsWith('studyo=')) void document.fonts.ready.then(() => box.current?.closest('section')?.scrollIntoView());
  }, []);

  const [shown, setShown] = useState<Shown>();
  const now = strip?.moment === moment ? strip : undefined;
  const heard = useRef<Run['heard']>({});
  const life = useRef<AbortController>(undefined);
  /** Sahnede tek oynayış olur: sonraki, öncekinin çekilmesini bekler. */
  const stageIsFree = useRef<Promise<void>>(undefined);
  const turns = useRef(0);
  const [recorder] = useState(() => createRecorder());
  const [player] = useState<Player>(() => ({
    play(name, still) {
      const length = recorder.play(name, still);
      heard.current.on?.(name, length);
      return length;
    },
    wait: (name) => recorder.wait(name),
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
      if (scene.alone) player.play(moment, isStill(stage.current!));
      else if (scene.play) void scene.play(handOn(stage.current!));
      else flushSync(() => setShown({ ...next, on: true }));
    };
  };
  /** Anın ölçüsü. Hareket ayarı o günden sonra değiştiyse geçmez. */
  const known = () => {
    const trace = measured.get(moment)?.trace;
    return trace?.still === isStill(stage.current!) ? trace : undefined;
  };
  const perform = async (mode: Mode, scene: Scene, wave: Wave | undefined, signal: AbortSignal) => {
    const old = known();
    let trace = old;
    for (let round = 1; !trace; round++) {
      const release = keepSeen(stage.current!);
      try {
        const start = await set(scene, signal);
        if (signal.aborted) return;
        trace = await measure({ stage: stage.current!, scene, moment, start, heard: heard.current, signal, round });
        if (signal.aborted) return;
      } finally {
        release();
      }
    }
    const skip = trace.still ? firstOf(moment) : 0;
    const next = { moment, scene, trace, wave: skip ? await waveOf(moment, sound.turn(moment), skip) : wave, skip };
    measured.set(moment, next);
    setStrip(next);
    // Ölçü sahneyi oynatarak alınır. Bilinen anda da sahne boş durmaz: sessizce bir kez oynar.
    if (mode === 'measure' && !old) return;

    const start = await set(scene, signal);
    if (mode === 'measure') return void (signal.aborted || start());
    // Göz önce duran hâli görür.
    await pause(timing.characterBreath, signal);
    if (signal.aborted) return;
    const isOurs = inScene(stage.current!, scene);
    const clock = mode === 'slow' ? takeClock({ owns: (element) => isOurs(element) || lanes.current!.contains(element), speed: slow }) : undefined;
    const { still } = trace;
    if (!clock) heard.current.on = (name) => name === moment && sound.play(name, still);
    flushSync(() => setGoing(true));
    start();
    const end = trace.lead + axisOf(trace, beatsOf(moment, device, skip));
    if (clock) while (!signal.aborted && clock.now() < end) await frame();
    else await pause(end, signal);
    clock?.leave();
    heard.current.on = undefined;
  };
  const run = async (mode: Mode) => {
    life.current?.abort();
    const { signal } = (life.current = new AbortController());
    if (mode !== 'measure') sound.take(() => signal.aborted || halt());
    const old = known();
    // Başka bir hareket ayarının sayıları ekranda kalmaz.
    if (!old) setStrip(undefined);
    setPhase(mode === 'measure' && old ? 'ready' : mode);
    setGoing(false);
    try {
      // Ses dokunuşun içinde açılır: tarayıcı sonrakine izin vermez. Ok tuşuyla hızla geçilen anlar inmez.
      await (mode === 'play' ? sound.load(moment) : pause(pressIn, signal));
      if (signal.aborted) return;
      const [scene, wave] = await Promise.all([sceneOf(moment), waveOf(moment, sound.turn(moment))]);
      await stageIsFree.current;
      if (signal.aborted) return;
      const work = perform(mode, scene, wave, signal);
      stageIsFree.current = work.catch(nothing);
      await work;
      if (signal.aborted) return;
      life.current.abort();
      setGoing(false);
      setPhase('ready');
    } catch {
      if (!signal.aborted) setPhase('failed');
    }
  };
  /** Sahne durur. Ölçülmeden durdurulan an yeniden, sessizce oynar. */
  const halt = () => {
    if (!now) return void run('measure');
    life.current?.abort();
    setGoing(false);
    setPhase('ready');
  };
  const pick = (next: MomentName) => {
    sound.take();
    change(next);
    setHash(`studyo=${next}`);
  };

  // Sahne ve ses ancak alet görününce iner. An ya da hareket ayarı değişince ölçü yenilenir.
  const enter = useEffectEvent(() => void run('measure'));
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some(({ isIntersecting }) => isIntersecting)) return;
      observer.disconnect();
      enter();
    });
    observer.observe(box.current!);
    return () => {
      observer.disconnect();
      life.current?.abort();
    };
  }, [moment, motion]);

  const beats = beatsOf(moment, device, now?.skip);
  const meeting = now && meet(now.trace, now.wave?.notes ?? [], beats);
  const name = nameOf(moment);
  const { by, note } = shown?.moment === moment ? shown.scene : {};
  const share = <CopyButton iconOnly label="Bağlantıyı kopyala" value={addressOf(moment)} />;
  const toggle = (mode: 'play' | 'slow') => () => (phase === mode ? sound.take() : void run(mode));
  return (
    <div className="doc-studio" ref={box} data-wide={wide || undefined} data-moment={moment} data-phase={phase}>
      {wide ? (
        <Rail value={moment} onPick={pick} onPlay={toggle('play')} />
      ) : (
        <Select
          label="An"
          value={moment}
          onChange={(next) => pick(next as MomentName)}
          options={groups.flatMap((group) => group.moments.map((one) => ({ value: one, label: nameOf(one), description: `${group.name}, ${one}` })))}
        />
      )}
      <div className="doc-studio__main">
        <div className="doc-studio__body">
          <div className="doc-studio__head">
            {/* Dar kapta ad, seçim kutusunda yazar. */}
            {wide && <h3>{name}</h3>}
            {wide && share}
            <p>
              <code className="doc-code">{moment}</code>
              {by && <DocLink to={`${kebab(by)}--belge`}>{by}</DocLink>}
            </p>
            {!wide && share}
          </div>
          {/* Sahne bir resimdir: dokunuşu alttaki butonlar yapar, odak içine girmez. */}
          <div className="doc-studio__stage">
            <div ref={stage} inert>
              <Live audience={shown?.scene.audience} bare>
                <PlayerContext value={player}>
                  {shown?.moment === moment && (
                    <div className="doc-studio__scene" data-form={shown.scene.form} style={{ '--_zoom': shown.scene.zoom } as Place}>
                      <shown.scene.View key={shown.turn} on={shown.on} />
                    </div>
                  )}
                </PlayerContext>
              </Live>
            </div>
            {note && <p data-alone={!by || undefined}>{note}</p>}
          </div>
          <div className="doc-studio__buttons">
            <Button icon={phase === 'play' ? StopIcon : PlayIcon} onPress={toggle('play')}>
              {phase === 'play' ? 'Durdur' : 'Oynat'}
            </Button>
            <Button variant="secondary" icon={phase === 'slow' ? StopIcon : wide ? SlowIcon : undefined} onPress={toggle('slow')}>
              {phase === 'slow' ? 'Durdur' : 'Yavaş oynat'}
            </Button>
          </div>
          <Strips ref={lanes} strip={now} meeting={meeting} beats={beats} going={going} />
          <div className="doc-studio__device">
            <SegmentedControl label="Titreşim hangi cihazda?" hideLabel options={devices} value={device} onChange={(value) => setDevice(value as Device)} fullWidth />
          </div>
          <Verdict phase={phase} strip={now} meeting={meeting} beats={beats} device={device} />
          <p className="doc-studio__help">
            Dik çizgi vuruştur, arkasındaki kuşak {near}&nbsp;ms sınırıdır. Yavaş oynatınca ses çalmaz, yalnızca notaların yeri yanar: yavaşlayan sesin perdesi bozulur. Bilgisayar titremez; hoparlörün ve yoğun
            işlemcinin gecikmesi de bu sayılarda yoktur. Bunlar{' '}
            <a className="doc-link" href={phoneCard} target="_blank" rel="noreferrer">
              telefon deneme kartıyla
            </a>{' '}
            denenir.
          </p>
        </div>
      </div>
    </div>
  );
}
