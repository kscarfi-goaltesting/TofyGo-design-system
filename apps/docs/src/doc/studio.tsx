import { useEffect, useRef, useState, type ComponentType, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { PlayerContext, timing, useAnswerFlow, type MomentName, type Player } from '@ds/core';
import { CheckCircleIcon, LinkIcon, PlayIcon, SlowIcon, StopIcon } from '@ds/icons';
import type { SoundPlayer } from '@ds/player';
import manifest from '@ds/player/manifest.json';
import { createRecorder } from '@ds/player/recorder';
import { Button, Icon, SegmentedControl, Select } from '@ds/react';
import { kebab } from '../kebab.ts';
import { pageId, setHash, useHash } from './anchor.ts';
import { DocLink } from './layout.tsx';
import { useDocGlobals } from './scope.tsx';
import { Live } from './story.tsx';
import { pageUrl } from './urls.ts';
import { useWide } from './wide.ts';
import './studio.css';

/* ---------- Anlar ---------- */

const groups: readonly { name: string; moments: readonly MomentName[] }[] = [
  { name: 'Dokunuş', moments: ['tap'] },
  { name: 'Cevap', moments: ['correct'] },
  { name: 'Görev ve şehir', moments: ['stamp'] },
];
const moments = groups.flatMap((group) => group.moments);
const opening: MomentName = 'correct';

const unheard: Partial<Record<MomentName, string>> = { step: 'Adım ya da eşik geçildi', hold: 'Basılı tutuldu', listen: 'Kelimeyi çalan butona basıldı', danger: 'Geri alınamayan iş onaylandı' };
interface Sound {
  name: string;
  files: string[];
  audible: number;
  beats?: number[];
  when: string;
}
const sounds = new Map((manifest.sounds as Sound[]).map((sound) => [sound.name, sound]));
const nameOf = (moment: MomentName) => (sounds.get(moment)?.when ?? unheard[moment] ?? moment).replace(/[:(].*/, '').trim();

const devices = [
  { value: 'ios', label: 'iPhone' },
  { value: 'android', label: 'Android' },
  { value: 'web', label: 'Tarayıcı' },
] as const;
type Device = (typeof devices)[number]['value'];
type Beat = readonly [at: number, how: string | number];
const feels = manifest.haptics.feels as unknown as Record<string, Record<Device, Beat[]>>;
const beatsOf = (moment: MomentName, device: Device): readonly Beat[] => feels[(manifest.haptics.moments as Record<string, string>)[moment] ?? '']?.[device] ?? [];

/* ---------- Saat ---------- */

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
  window.requestAnimationFrame = (run) => requestAnimationFrame((stamp) => run(start + at + Math.max(0, stamp - since) * speed));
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

/** Görüntünün vurduğu yer: hangi parça, hareketinin hangi anında. Belirir, yerine varır ya da en dibe basar. */
interface Strike {
  part: string;
  at: 'starts' | 'lands' | 'presses';
  /** Vuruşu birden çok parça verir: eşleşen iki kart. */
  count?: number;
}
const timingOf = (animation: Animation) => animation.effect!.getComputedTiming();
const endOf = (animation: Animation) => Number(timingOf(animation).endTime);
const delayOf = (animation: Animation) => timingOf(animation).delay ?? 0;

/** Parça hareketinin kaçıncı milisaniyesinde yerine varır, kaçıncısında en dibe basar? Hareket sarılıp çizilen yerinden okunur. */
function poseBeat(element: Element, animations: readonly Animation[], at: 'lands' | 'presses'): number {
  const held = animations.map((animation) => animation.currentTime);
  const end = Math.max(...animations.map(endOf));
  const pose = (time: number) => {
    for (const animation of animations) animation.currentTime = Math.min(time, endOf(animation) - 0.01);
    const { transform } = getComputedStyle(element);
    const { a, b, e, f } = new DOMMatrix(transform === 'none' ? '' : transform);
    return { scale: Math.hypot(a, b), way: Math.hypot(e, f) };
  };
  const [first, last] = [pose(0), pose(end)];
  const near = Math.min(0.5, Math.abs(first.way - last.way) / 40);
  const there = ({ scale, way }: typeof last) => Math.abs(scale - last.scale) <= 0.002 && Math.abs(way - last.way) <= near;
  const step = 8;
  let beat = end;
  let least = Infinity;
  // Önce kaba, sonra bulduğu yerin çevresinde ince aranır.
  const look = (from: number, to: number, by: number) => {
    for (let time = from; time <= to; time += by) {
      const now = pose(time);
      if (at === 'lands' && there(now)) return void (beat = time);
      if (at === 'presses' && now.scale < least) [beat, least] = [time, now.scale];
    }
  };
  look(at === 'lands' ? step : 0, end, step);
  if (at === 'presses') least = Infinity;
  look(Math.max(0, beat - step), Math.min(end, beat + step), 1);
  animations.forEach((animation, index) => (animation.currentTime = held[index]!));
  return beat;
}

interface Bar {
  from: number;
  to: number;
  main: boolean;
}
/** Bir oynayışın izi. Yerler sahnenin ilk kıpırtısından sayılır, ms. */
interface Trace {
  bars: readonly Bar[];
  /** Görüntünün vurduğu anlar. */
  hits: readonly number[];
  /** Bileşenin anı istediği yerler. Ses ve titreşim buradan başlar. */
  asks: readonly number[];
  end: number;
}

/* ---------- Sahneler ---------- */

/** Sahnedeki parmak. */
interface Hand {
  tap(selector: string, index?: number): void;
  /** Gerçek parmak gibi: iner, kalkarken tıklar. */
  press(selector: string, index?: number): Promise<void>;
  wait(ms: number): Promise<void>;
}
interface Scene {
  /** Sahnedeki bileşen. Adı kendi sayfasına götürür. */
  by: string;
  View: ComponentType<{ on: boolean }>;
  /** Andan önce olanlar: ilk kart seçilir. */
  before?: (hand: Hand) => Promise<void>;
  /** Anı başlatan dokunuş. Yoksa `on` başlatır. */
  play?: (hand: Hand) => void | Promise<void>;
  strikes: readonly Strike[];
}
const nothing = () => {};

const scenes: Partial<Record<MomentName, () => Promise<Scene>>> = {
  tap: async () => ({
    by: 'Button',
    View: () => <Button variant="secondary" onPress={nothing}>Show the map</Button>,
    play: (hand) => hand.press('.ds-button'),
    strikes: [{ part: '.ds-button', at: 'lands' }],
  }),
  correct: async () => {
    const [{ AnswerGroup }, { FeedbackBar }] = await Promise.all([import('../../../../packages/react/src/AnswerGroup/AnswerGroup.tsx'), import('../../../../packages/react/src/FeedbackBar/FeedbackBar.tsx')]);
    const options = [
      { value: 'bicycle', label: 'a bicycle', word: 'bicycle' },
      { value: 'ball', label: 'a ball', word: 'ball' },
    ] as const;
    function View() {
      const flow = useAnswerFlow({ answer: 'bicycle' });
      return (
        <>
          <AnswerGroup label="Which one can you ride?" layout="grid" options={options} flow={flow} />
          <FeedbackBar kind={flow.feedback} playKey={flow.attempts} onAction={flow.proceed} />
        </>
      );
    }
    return { by: 'AnswerGroup', View, play: (hand) => hand.tap('[role=radio]'), strikes: [{ part: '.ds-face-badge__pill', at: 'starts' }] };
  },
  stamp: async () => {
    const { Stamp } = await import('../../../../packages/react/src/Stamp/Stamp.tsx');
    return { by: 'Stamp', View: ({ on }) => <Stamp city="london" state={on ? 'stamped' : 'empty'} animated />, strikes: [{ part: '.ds-stamp__print', at: 'lands' }] };
  },
};
const loaded = new Map<MomentName, Promise<Scene>>();
const sceneOf = (moment: MomentName) => {
  const known = loaded.get(moment) ?? scenes[moment]!();
  loaded.set(moment, known);
  return known;
};

/* ---------- Oynatma ---------- */

const wait = (ms: number) => new Promise<void>((done) => window.setTimeout(done, ms));
const handOn = (stage: HTMLElement): Hand => {
  const part = (selector: string, index = 0) => stage.querySelectorAll<HTMLElement>(selector)[index];
  return {
    tap: (selector, index) => part(selector, index)?.click(),
    async press(selector, index) {
      const target = part(selector, index);
      const face = target?.closest('.ds-press');
      face?.setAttribute('data-pressed', '');
      await wait(60);
      face?.removeAttribute('data-pressed');
      target?.click();
    },
    wait,
  };
};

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

/** Anı sessizce oynatır ve izini okur. */
async function measure({ stage, scene, moment, start, asked, signal }: { stage: HTMLElement; scene: Scene; moment: MomentName; start: () => void; asked: { on?: (name: MomentName, length: number) => void }; signal: AbortSignal }): Promise<Trace | null> {
  const clock = takeClock(1);
  const seen = new Set<Animation>();
  const bars: Bar[] = [];
  const hits: number[] = [];
  const asks: number[] = [];
  const ends = new Map<Animation, number>();
  let last = 0;
  const collect = () => {
    const fresh = new Map<Element, Animation[]>();
    for (const animation of stage.getAnimations({ subtree: true })) {
      if (seen.has(animation)) continue;
      seen.add(animation);
      const { target, pseudoElement } = animation.effect as KeyframeEffect;
      if (!target || !Number.isFinite(endOf(animation))) continue;
      const at = clock.now();
      ends.set(animation, at + endOf(animation));
      last = Math.max(last, at + endOf(animation));
      const own = pseudoElement ? undefined : scene.strikes.find(({ part }) => target.matches(part));
      bars.push({ from: at + delayOf(animation), to: at + endOf(animation), main: own !== undefined });
      if (!pseudoElement) fresh.set(target, [...(fresh.get(target) ?? []), animation]);
    }
    const at = clock.now();
    for (const strike of scene.strikes) {
      for (const [element, animations] of fresh) {
        if (!element.matches(strike.part) || hits.length >= scene.strikes.reduce((sum, { count = 1 }) => sum + count, 0)) continue;
        hits.push(at + (strike.at === 'starts' ? Math.min(...animations.map(delayOf)) : poseBeat(element, animations, strike.at)));
      }
    }
  };
  const observer = new MutationObserver(collect);
  observer.observe(stage, { subtree: true, childList: true, attributes: true, characterData: true });
  // Bitiş olayı bir sonraki karede gelir; bittiği an hareketin kendi süresidir.
  const ended = ({ target }: Event) => {
    const due = [...ends].filter(([animation]) => (animation.effect as KeyframeEffect).target === target && animation.playState === 'finished').map(([, end]) => end);
    if (due.length) clock.set(Math.max(...due));
  };
  for (const name of ['animationend', 'transitionend']) stage.addEventListener(name, ended, { capture: true, signal });
  asked.on = (name, length) => {
    if (name !== moment) return;
    asks.push(clock.now());
    last = Math.max(last, clock.now() + length);
  };
  const stop = () => {
    observer.disconnect();
    delete asked.on;
    clock.leave();
  };
  try {
    start();
    while (!signal.aborted && clock.now() < Math.max(last, 400) && clock.now() < 8000) await frame();
  } finally {
    stop();
  }
  if (signal.aborted) return null;
  const zero = Math.min(...bars.map(({ from }) => from), ...asks);
  const audible = sounds.get(moment)?.audible ?? 0;
  const from = (at: number) => at - zero;
  const end = Math.max(...bars.map(({ to }) => from(to)), ...asks.map((at) => from(at) + audible));
  return { bars: bars.map((bar) => ({ ...bar, from: from(bar.from), to: from(bar.to) })), hits: hits.map(from), asks: asks.map(from), end };
}

/* ---------- Ses dalgası ---------- */

interface Wave {
  data: Float32Array;
  rate: number;
  notes: readonly number[];
}
const waves = new Map<string, Promise<Wave>>();
async function decode(file: string, beats: readonly number[]): Promise<Wave> {
  const { soundFiles } = (await import('../../../../packages/player/generated/files.js')) as { soundFiles: Record<string, () => Promise<{ default: string }>> };
  const { default: text } = await soundFiles[file]!();
  const bytes = Uint8Array.from(atob(text), (letter) => letter.charCodeAt(0));
  const buffer = await new OfflineAudioContext(1, 1, 48_000).decodeAudioData(bytes.buffer);
  const data = buffer.getChannelData(0);
  return { data, rate: buffer.sampleRate, notes: beats.map((beat) => onset(data, buffer.sampleRate, beat)) };
}
const waveOf = (sound: Sound, turn: number) => {
  const file = sound.files[turn % sound.files.length]!.replace(/^.*\/|\.\w+$/g, '');
  const known = waves.get(file) ?? decode(file, sound.beats ?? [0]);
  waves.set(file, known);
  return known;
};
/** Notanın dalgada yükselmeye başladığı yer, ms. Bildirilen yerinin iki yanında aranır. */
function onset(data: Float32Array, rate: number, beat: number): number {
  const loud = (ms: number) => {
    const from = Math.max(0, Math.round((ms * rate) / 1000));
    let sum = 0;
    for (let i = from; i < from + (rate * 3) / 1000; i++) sum += (data[i] ?? 0) ** 2;
    return Math.sqrt(sum);
  };
  const first = Math.max(-3, beat - near);
  const levels = Array.from({ length: beat + near - first + 1 }, (_, i) => loud(first + i));
  let foot = 0;
  let best = { foot: 0, rise: 0 };
  levels.forEach((level, i) => {
    if (level < levels[foot]!) foot = i;
    if (level - levels[foot]! > best.rise) best = { foot, rise: level - levels[foot]! };
  });
  const at = levels.findIndex((level, i) => i >= best.foot && level >= levels[best.foot]! + best.rise * 0.2);
  // Pencere notayı 2 ms önceden görür.
  return Math.max(0, first + at + (at > 0 ? 2 : 0));
}

/** Görüntünün, sesin ve titreşimin vuruşları arasında kabul edilen en büyük fark, ms. */
const near = 25;

/* ---------- Ekran ---------- */

export interface StudioSound {
  player: SoundPlayer;
  /** Sayfanın sesini açar. İlk dokunuşta bir kez. */
  open(): void;
}

export function Studio(_props: { sound?: StudioSound }) {
  const box = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const hash = useHash();
  const asked = /^studyo=(.+)$/.exec(hash)?.[1] as MomentName | undefined;
  const moment = asked && moments.includes(asked) ? asked : opening;
  const { motion } = useDocGlobals();
  const [device, setDevice] = useState<Device>('ios');
  const [shown, setShown] = useState<{ moment: MomentName; scene: Scene; turn: number; on: boolean } | null>(null);
  const [trace, setTrace] = useState<{ moment: MomentName; trace: Trace; wave: Wave | undefined } | null>(null);
  const [phase, setPhase] = useState<'measure' | 'idle' | 'play' | 'slow'>('measure');
  const wide = useWide(box, 600);
  const listener = useRef<{ on?: (name: MomentName, length: number) => void }>({});
  const life = useRef<AbortController>(undefined);
  const turns = useRef(0);
  const [stagePlayer] = useState<Player>(() => {
    const recorder = createRecorder();
    return {
      play(name) {
        const length = recorder.play(name);
        listener.current.on?.(name, length);
        return length;
      },
      stop: recorder.stop,
    };
  });

  const run = async (mode: 'measure' | 'play' | 'slow') => {
    life.current?.abort();
    const { signal } = (life.current = new AbortController());
    setPhase(mode);
    const [scene, wave] = await Promise.all([sceneOf(moment), sounds.has(moment) ? waveOf(sounds.get(moment)!, 0) : undefined]);
    if (signal.aborted) return;
    const turn = ++turns.current;
    flushSync(() => setShown({ moment, scene, turn, on: false }));
    const box = stage.current!;
    await calm(box, signal);
    if (signal.aborted) return;
    await scene.before?.(handOn(box));
    const start = () => (scene.play ? void scene.play(handOn(box)) : flushSync(() => setShown({ moment, scene, turn, on: true })));
    const found = await measure({ stage: box, scene, moment, start, asked: listener.current, signal });
    if (!found) return;
    setTrace({ moment, trace: found, wave });
    setPhase('idle');
  };
  useEffect(() => {
    void run('measure');
    return () => life.current?.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [moment, motion]);

  const now = trace?.moment === moment ? trace : null;
  return (
    <div className="doc-studio" ref={box} data-phase={phase}>
      <div ref={stage} className="doc-studio__stage" inert>
        <PlayerContext value={stagePlayer}>
          <Live center bare>
            {shown && <shown.scene.View key={`${shown.moment}${shown.turn}`} on={shown.on} />}
          </Live>
        </PlayerContext>
      </div>
      <pre>{JSON.stringify(now && { ...now.trace, notes: now.wave?.notes, beats: beatsOf(moment, device), wide }, null, 1)}</pre>
      <Button icon={PlayIcon} onPress={() => void run('play')}>Oynat</Button>
      <Button icon={SlowIcon} variant="secondary" onPress={() => void run('slow')}>Yavaş oynat</Button>
      <SegmentedControl label="Cihaz" hideLabel size="sm" options={devices} value={device} onChange={(value) => setDevice(value as Device)} />
    </div>
  );
}
