import type { ReactElement } from 'react';
import { act, fireEvent } from '@testing-library/react-native';
import type { ViewStyle } from 'react-native';
import type { TestInstance } from 'test-renderer';
import { soundGate, type AppProviderProps, type MomentName, type SoundTurn } from '@ds/core';
import { createRecorder } from '@ds/player/recorder';
import { beatsFrom, beatsIn, type Beats, type Flow, type Pose } from '../../../player/test/flow-rules.ts';
import { render } from '../render.tsx';
import { styleOf } from '../style-of.ts';

interface Curve {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}
type Frames = Record<string, { transform?: ViewStyle['transform']; animationTimingFunction?: Curve }>;
/** `animate` çıktısı: aynı öğedeki hareketler, her alan sırayla. */
interface Moves {
  animationName: Frames[];
  animationDuration: number[];
  animationDelay: number[];
  animationTimingFunction: Curve[];
  animationIterationCount: (number | 'infinite')[];
}

/** Geçen zamanın oranından yolun oranı. */
function eased({ x1, y1, x2, y2 }: Curve, x: number): number {
  const on = (a: number, b: number, t: number) => 3 * a * t * (1 - t) ** 2 + 3 * b * t ** 2 * (1 - t) + t ** 3;
  let [low, high] = [0, 1];
  for (let round = 0; round < 24; round++) {
    const middle = (low + high) / 2;
    if (on(x1, x2, middle) < x) low = middle;
    else high = middle;
  }
  return on(y1, y2, low);
}

const poseOf = (transform: ViewStyle['transform']): Pose => {
  const all = Object.assign({}, ...(transform as object[])) as Record<string, number | string | undefined>;
  const number = (name: string, rest: number) => parseFloat(String(all[name] ?? rest));
  return { scale: number('scale', number('scaleX', 1)), way: Math.hypot(number('translateX', 0), number('translateY', 0)) };
};

/**
 * Hareketin bir anındaki poz, yazıldığı karelerden hesaplanır. Testte arayüz iş parçacığı yoktur, Reanimated hiçbir kare çizmez.
 * Kare kendi eğrisini söylemezse hareketinki geçerlidir.
 */
function poseIn(frames: Frames, curve: Curve, progress: number): Pose {
  const stops = Object.entries(frames)
    .filter(([, { transform }]) => transform)
    .map(([key, { transform, animationTimingFunction = curve }]) => ({ at: key === 'from' ? 0 : key === 'to' ? 1 : parseFloat(key) / 100, pose: poseOf(transform), curve: animationTimingFunction }))
    .sort((one, other) => one.at - other.at);
  const next = stops.find(({ at }) => at >= progress) ?? stops.at(-1)!;
  const last = stops[Math.max(0, stops.indexOf(next) - 1)]!;
  if (next === last) return next.pose;
  const part = eased(last.curve, (progress - last.at) / (next.at - last.at));
  const between = (from: number, to: number) => from + (to - from) * part;
  return { scale: between(last.pose.scale, next.pose.scale), way: between(last.pose.way, next.pose.way) };
}

/** Öğenin hareketleri hangi anda basar, hangi anda yerine varır? */
function measure({ animationName, animationDuration, animationDelay, animationTimingFunction, animationIterationCount }: Moves): Beats {
  // Öğenin yerini son yazılan hareket söyler.
  const index = animationName.map((frames) => Object.values(frames).some(({ transform }) => transform)).lastIndexOf(true);
  if (index < 0 || animationIterationCount[index] === 'infinite') return {};
  const [duration, delay] = [animationDuration[index]!, animationDelay[index]!];
  return beatsIn((time) => poseIn(animationName[index]!, animationTimingFunction[index]!, Math.min(1, Math.max(0, (time - delay) / duration))), delay + duration);
}

/** Bir öğede birlikte başlayan hareketler. Süreler akışın başından, ms. */
export interface Strip extends Beats {
  element: TestInstance;
  /** Hareketin beklemesi bitip ekranda başladığı an. */
  starts: number;
}

const probe = createRecorder({ device: 'ios' }).settings;
/** Marka ses veriyor mu, titriyor mu? Vermeyen markada zaman çizgisi yoktur. */
export const hears = probe.channels.includes('effects');
export const feels = probe.channels.includes('haptics');

export interface PlayOptions extends Omit<AppProviderProps, 'children' | 'player'> {
  /** Titreşim hangi telefonun vuruşlarıyla not edilsin? */
  device?: 'ios' | 'android';
}

/**
 * Gerçek bileşen, testin saati. Sesin ve titreşimin yerini kayıtçı, görüntünün yerini `strips` ve `character` söyler.
 * Kurallar web'dekiyle aynı dosyadan okunur: `packages/player/test/flow-rules.ts`.
 */
export async function play(ui: ReactElement, { device = 'ios', ...provider }: PlayOptions = {}) {
  jest.useFakeTimers();
  const zero = Date.now();
  const now = () => Date.now() - zero;
  const recorder = createRecorder({ device });
  const asked: { at: number; moment: MomentName; length: number }[] = [];
  const gates: { by: SoundTurn; from: number; to: number }[] = [];
  const leave = soundGate.subscribe(() => {
    const by = soundGate.get();
    const open = gates.at(-1);
    if (open?.to === Infinity) open.to = now();
    if (by) gates.push({ by, from: now(), to: Infinity });
  });
  const player = {
    ...recorder,
    play(moment: MomentName) {
      const at = now();
      const length = recorder.play(moment);
      asked.push({ at, moment, length });
      return length;
    },
  };
  flows.add(leave);

  const screen = await render(ui, { ...provider, player });
  const strips: Strip[] = [];
  const seen = new Map<TestInstance, string>();
  const dances: number[] = [];
  /** Yeni başlayan hareketleri ölçer, karakterin yeni hareketini not eder. */
  const tend = () => {
    const at = now();
    for (const element of screen.container.queryAll(() => true)) {
      if (element.props.testID === 'lottie' && !seen.has(element)) {
        seen.set(element, 'lottie');
        dances.push(at);
      }
      const moves = styleOf(element) as unknown as Moves;
      if (!Array.isArray(moves.animationName)) {
        if (seen.get(element) !== 'lottie') seen.delete(element);
        continue;
      }
      const mark = JSON.stringify([moves.animationName, moves.animationDuration, moves.animationDelay]);
      if (seen.get(element) === mark) continue;
      seen.set(element, mark);
      strips.push({ element, starts: at + Math.min(...moves.animationDelay), ...beatsFrom(at, measure(moves)) });
    }
  };
  const step = async (run: () => unknown) => {
    await act(async () => {
      await run();
    });
    tend();
  };
  const until = async (at: number) => {
    setTimeout(() => {}, at - now());
    while (now() < at) await step(() => jest.advanceTimersToNextTimer());
    // Aynı ana düşen öbür zamanlayıcılar.
    await step(() => jest.advanceTimersByTime(0));
  };
  tend();

  return {
    ...screen,
    now,
    asked,
    events: recorder.events,
    /** Kuralların okuduğu kayıt. */
    get flow(): Flow {
      return { asked, events: recorder.events, gates: gates.map((gate) => ({ ...gate, to: Math.min(gate.to, now()) })) };
    },
    /** Saati verilen ana götürür. Her zamanlayıcıda durur. */
    until,
    /** Saati bu kadar ilerletir. */
    wait: (ms: number) => until(now() + ms),
    /** Bir olay: ölçü, mikrofonun haberi. Saat ilerlemez. */
    step,
    /** Parmak basar ve kalkar. */
    press: (element: TestInstance) => step(() => fireEvent.press(element)),
    /** Ekranda oynayan hareketler, başladıkları sırayla. `after` verilirse yalnızca o andan sonrakiler. */
    strips: (after = 0): Strip[] => strips.filter(({ starts }) => starts >= after).sort((one, other) => one.starts - other.starts),
    /** Karakterin son hareketindeki vuruşun anı. Lottie ilk karesini yüklendiği anda gösterir. */
    character: (cue: number) => dances.at(-1)! + cue,
  };
}

const flows = new Set<() => void>();
afterEach(() => {
  flows.forEach((leave) => leave());
  flows.clear();
  jest.useRealTimers();
});
