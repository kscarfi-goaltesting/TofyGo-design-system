import { act, type ReactNode } from 'react';
import { soundGate, type AppProviderProps, type MomentName, type SoundTurn } from '@ds/core';
import { createRecorder } from '@ds/player/recorder';
import { onTestFinished, vi } from 'vitest';
import { beatsFrom, beatsIn, type Beats, type Flow } from '../../../player/test/flow-rules.ts';
import { render } from '../render.tsx';

// Testin saati sahtedir. Dosyaların inmesi ve sayfanın gerçekten çizilmesi için gerçek saat burada saklanır.
const realTimeout = globalThis.setTimeout.bind(globalThis);
const realFrame = globalThis.requestAnimationFrame.bind(globalThis);
const nap = (ms: number) => new Promise<void>((done) => realTimeout(done, ms));
const frame = () => new Promise<void>((done) => realFrame(() => done()));
/** Sıradaki işlerin hepsi biter: söz veren her şey, React'in işleri. */
const breath = () =>
  new Promise<void>((done) => {
    const { port1, port2 } = new MessageChannel();
    port1.onmessage = () => {
      port1.close();
      done();
    };
    port2.postMessage(null);
  });

const world = globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean };
async function inAct(run: () => unknown) {
  world.IS_REACT_ACT_ENVIRONMENT = true;
  await act(async () => {
    await run();
    // Çizim önbellekten birkaç adımda gelir; saat ilerlemeden yerine otursun.
    for (let round = 0; round < 4; round++) await breath();
  });
  world.IS_REACT_ACT_ENVIRONMENT = false;
}

const timingOf = (animation: Animation) => animation.effect!.getComputedTiming();
const endOf = (animation: Animation) => Number(timingOf(animation).endTime);

/** Öğenin hareketleri hangi anda basar, hangi anda yerine varır? Çizilen boyundan ölçülür. */
function measure(element: Element, all: readonly Animation[]): Beats {
  // Safari'de henüz başlamamış hareketin yeri boştur, boş yer geri yazılamaz.
  const animations = all.filter(({ currentTime }) => currentTime !== null);
  const end = Math.max(...animations.map(endOf));
  if (!Number.isFinite(end)) return {};
  const held = animations.map((animation) => animation.currentTime);
  const beats = beatsIn((time) => {
    animations.forEach((animation) => (animation.currentTime = Math.min(time, endOf(animation) - 0.01)));
    const { transform } = getComputedStyle(element);
    const { a, b, e, f } = new DOMMatrix(transform === 'none' ? '' : transform);
    return { scale: Math.hypot(a, b), way: Math.hypot(e, f) };
  }, end);
  animations.forEach((animation, index) => (animation.currentTime = held[index]!));
  return beats;
}

/** Bir öğede birlikte başlayan hareketler. Süreler akışın başından, ms. */
export interface Strip extends Beats {
  element: Element;
  animations: readonly Animation[];
  at: number;
  /** Hareketin beklemesi bitip ekranda başladığı an. */
  starts: number;
}

const probe = createRecorder().settings;
/** Marka ses veriyor mu, titriyor mu? Vermeyen markada zaman çizgisi yoktur. */
export const hears = probe.channels.includes('effects');
export const feels = probe.channels.includes('haptics');

export interface PlayOptions extends Omit<AppProviderProps, 'children' | 'player'> {
  /** Titreşim hangi cihazın vuruşlarıyla not edilsin? */
  device?: 'web' | 'ios' | 'android';
}

/**
 * Gerçek bileşen, testin saati. Zamanlayıcılar, Lottie ve CSS hareketleri aynı sahte saatle yürür: makine yavaş olsa da
 * hiçbir an kaymaz. Sesin ve titreşimin yerini kayıtçı, görüntünün yerini `strips` ve `character` söyler.
 */
export async function play(ui: ReactNode, { device, ...provider }: PlayOptions = {}) {
  // `render` sayfanın odağı almasını gerçek karelerle bekler; saat sahteyken kare gelmez.
  const page = window.frameElement;
  for (let round = 0; page && page.ownerDocument.activeElement !== page && round < 50; round++) {
    window.focus();
    await frame();
  }
  vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'Date', 'performance', 'requestAnimationFrame', 'cancelAnimationFrame'] });
  const zero = Date.now();
  const now = () => Date.now() - zero;
  const seen = new Set<Animation>();
  const strips: Strip[] = [];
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
    play(moment: MomentName, still?: boolean) {
      const at = now();
      const length = recorder.play(moment, still);
      asked.push({ at, moment, length });
      return length;
    },
  };

  /** Yeni başlayan hareketleri durdurur, vuruşlarını ölçer. Süresi dolanı bitirir: bitiş olayı gerçek karede gelir. */
  const tend = async (): Promise<void> => {
    const fresh = new Map<Element, Animation[]>();
    for (const animation of document.getAnimations()) {
      const { target } = animation.effect as KeyframeEffect;
      if (!target || seen.has(animation)) continue;
      seen.add(animation);
      animation.pause();
      fresh.set(target, [...(fresh.get(target) ?? []), animation]);
      const end = endOf(animation);
      if (Number.isFinite(end)) setTimeout(() => {}, end);
    }
    const at = now();
    for (const [element, animations] of fresh) {
      strips.push({ element, animations, at, starts: at + Math.min(...animations.map((animation) => timingOf(animation).delay ?? 0)), ...beatsFrom(at, measure(element, animations)) });
    }
    const due = strips.flatMap((strip) => strip.animations.filter((animation) => animation.playState === 'paused' && at >= strip.at + endOf(animation)));
    if (due.length === 0) return;
    due.forEach((animation) => animation.finish());
    await inAct(async () => {
      await frame();
      await frame();
    });
    await tend();
  };
  const step = async (run: () => unknown) => {
    await inAct(run);
    await tend();
  };
  const until = async (at: number) => {
    setTimeout(() => {}, at - now());
    while (now() < at) await step(() => vi.advanceTimersToNextTimer());
    // Aynı ana düşen öbür zamanlayıcılar.
    await step(() => vi.advanceTimersByTime(0));
  };

  let screen: Awaited<ReturnType<typeof render>> | undefined = undefined;
  onTestFinished(async () => {
    leave();
    // Lottie'nin saati bekleyen kareyle durur. Kare gelmeden saat gerçeğe dönerse sıradaki testte hiçbir çizim yürümez.
    await screen?.unmount();
    if (vi.isFakeTimers()) vi.advanceTimersByTime(100);
    vi.useRealTimers();
  });
  screen = await render(ui, { ...provider, player });
  await tend();

  return {
    ...screen,
    now,
    asked,
    events: recorder.events,
    /** Kuralların okuduğu kayıt. */
    get flow(): Flow {
      return { asked, events: recorder.events, gates };
    },
    /** Saati verilen ana götürür. Her zamanlayıcıda ve her hareketin sonunda durur. */
    until,
    /** Saati bu kadar ilerletir. */
    wait: (ms: number) => until(now() + ms),
    /** Saat dururken dosyaların inmesini bekler. */
    async ready(is: () => unknown) {
      for (let round = 0; !is() && round < 400; round++) {
        await nap(5);
        await step(() => vi.advanceTimersByTime(0));
      }
      if (!is()) throw new Error('Beklenen parça gelmedi.');
    },
    /** Bir olay: mikrofonun haberi, yeni bir prop. Saat ilerlemez. */
    step,
    /** Parmak basar ve kalkar. `userEvent` beklerken testin saatini ilerletirdi. */
    async tap(selector: string, index = 0) {
      const target = screen.container.querySelectorAll<HTMLElement>(selector)[index];
      if (!target) throw new Error(`${selector} sayfada yok.`);
      await step(() => {
        for (const type of ['pointerdown', 'pointerup']) target.dispatchEvent(new PointerEvent(type, { bubbles: true, isPrimary: true, pointerType: 'touch' }));
        target.click();
      });
    },
    /** Verilen öğelerin hareketleri, başladıkları sırayla. `after` verilirse yalnızca o andan sonrakiler. */
    strips: (selector: string, after = 0): Strip[] => strips.filter(({ element, starts }) => starts >= after && element.matches(selector)).sort((one, other) => one.starts - other.starts),
    /** Karakterin verilen vuruşu ekranda hangi anda görünür? Lottie'nin son çizdiği kareden hesaplanır. */
    async character(cue: number) {
      const { default: lottie } = (await import('lottie-web/build/player/lottie_light.js')) as unknown as { default: { getRegisteredAnimations(): { currentRawFrame: number; frameMult: number }[] } };
      await until(now() + 16 - (now() % 16));
      const item = lottie.getRegisteredAnimations().at(-1)!;
      return Math.round(now() + cue - item.currentRawFrame / item.frameMult);
    },
  };
}
