import type { LottiePlayer } from 'lottie-web';

/** Oynatıcının hafif sürümü yalnızca gerektiğinde iner: ayrı bir parça olarak derlenir, ana pakete girmez. */
let player: Promise<LottiePlayer> | undefined;
const loadPlayer = () =>
  (player ??= import('lottie-web/build/player/lottie_light.js').then(
    (m) => m.default as LottiePlayer,
    (error: unknown) => {
      // İnmeyen oynatıcı saklanmaz: bağlantı gelince sıradaki hareket yeniden ister.
      player = undefined;
      throw error;
    },
  ));

interface Place {
  translate?: string | number | undefined;
  scale?: string | number | undefined;
}

export interface PlayOptions {
  loop: boolean;
  /** Çizimin yeri ve boyu. Kapta önceki hareket dururken yenisininki değişmesin diye katmanın kendisine yazılır. */
  place?: Place | undefined;
  /** Önceki sahnedeki yeri ve boyu. Verilirse çizim orada belirir, sonra kendi yerine oturur: karakter tek karede boy değiştirmez. */
  before?: Place | undefined;
  /** Çizim hazır olunca sorulur: hareket kaçıncı milisaniyesinden başlasın? */
  from?: (() => number) | undefined;
  /** Çizim yerine kondu: önceki katman kalkabilir. */
  onStart?: (() => void) | undefined;
  /** Hareket yürüdü, çizim `at` milisaniyesinde. Oynatıcının saati çizim kurulurken de işler; ses bu kareden sayılmazsa görüntünün gerisinde kalır. */
  onPlay?: ((at: number) => void) | undefined;
  /** Döngünün her yeni turunda. */
  onLoop?: (() => void) | undefined;
  /** Döngü olmayan hareket bitti. */
  onEnd?: (() => void) | undefined;
}

/** Lottie verisini kapta kendi katmanında oynatır. `signal` kesilince yalnızca o katman kalkar. */
export async function playLottie(box: HTMLElement, data: Promise<object>, options: PlayOptions, signal: AbortSignal): Promise<void> {
  const [lottie, animationData] = await Promise.all([loadPlayer(), data]);
  if (signal.aborted) return;
  const layer = box.appendChild(document.createElement('div'));
  Object.assign(layer.style, options.before ?? options.place);
  const item = lottie.loadAnimation({
    container: layer,
    renderer: 'svg',
    loop: options.loop,
    autoplay: true,
    // Oynatıcı verinin içine yazar; önbellekteki asıl veri bozulmasın.
    animationData: structuredClone(animationData),
    rendererSettings: { preserveAspectRatio: 'xMidYMid meet', focusable: false },
  });
  const from = options.from?.() ?? 0;
  if (from > 0) item.goToAndPlay(from);
  const play = () => {
    item.removeEventListener('enterFrame', play);
    options.onPlay?.((item.currentRawFrame / item.frameRate) * 1000);
  };
  item.addEventListener('enterFrame', play);
  item.addEventListener('DOMLoaded', () => {
    options.onStart?.();
    if (!options.before) return;
    // İlk yeri çizilmiş sayılsın ki tarayıcı oradan başlatsın.
    layer.getBoundingClientRect();
    Object.assign(layer.style, { translate: 'none', scale: 'none' }, options.place);
  });
  item.addEventListener('loopComplete', () => options.onLoop?.());
  item.addEventListener('complete', () => options.onEnd?.());
  signal.addEventListener(
    'abort',
    () => {
      item.destroy();
      layer.remove();
    },
    { once: true },
  );
}
