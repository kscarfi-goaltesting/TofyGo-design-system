import type { AnimationItem } from 'lottie-web';

/** `lottie-web` yalnızca gerektiğinde iner: ayrı bir parça olarak derlenir, ana pakete girmez. */
let lib: Promise<typeof import('lottie-web')> | undefined;
const loadLottie = () => (lib ??= import('lottie-web'));

/** Lottie verisini bir kapta oynatır. Dönen işlev kabı temizler. */
export async function playLottie(container: HTMLElement, data: object, options: { loop: boolean; onEnd?: () => void }): Promise<() => void> {
  const { default: lottie } = await loadLottie();
  if (!container.isConnected) return () => {};
  const item: AnimationItem = lottie.loadAnimation({
    container,
    renderer: 'svg',
    loop: options.loop,
    autoplay: true,
    animationData: data,
    rendererSettings: { preserveAspectRatio: 'xMidYMid meet', focusable: false },
  });
  const onComplete = () => options.onEnd?.();
  if (!options.loop) item.addEventListener('complete', onComplete);
  return () => {
    item.removeEventListener('complete', onComplete);
    item.destroy();
  };
}
