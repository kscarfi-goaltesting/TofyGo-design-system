import type { ReactNode } from 'react';
import axe from 'axe-core';
import { expect, vi } from 'vitest';
import { render as renderPlain } from 'vitest-browser-react';
import { AppProvider, type AppProviderProps, type MomentName } from '../src/index.ts';
import '@ds/art/fonts.css';
import '../src/styles.css';

/**
 * Klavyeyi testin sayfasına verir. Testler bir iframe içinde koşar ve `userEvent.tab()`, `click` ile `keyboard`'ın tersine
 * odağı önce oraya taşımaz: sayfaya henüz dokunulmadıysa Tab dıştaki sayfaya gider. Firefox'ta içeri hiç girmeyebilir.
 * `document.hasFocus()` burada kanıt değildir: Playwright onu her sayfada `true` yapar. Dıştaki sayfanın odağına bakılır.
 */
async function takeKeyboard() {
  const frame = window.frameElement;
  const holds = () => !frame || frame.ownerDocument.activeElement === frame;
  for (let round = 0; !holds() && round < 50; round++) {
    window.focus();
    await new Promise(requestAnimationFrame);
  }
  if (!holds()) throw new Error('Testin sayfası klavyeyi alamadı: Tab dıştaki sayfaya gider.');
}

/** Sahte saat bunu durdurmaz. */
const nextFrame = window.requestAnimationFrame.bind(window);

let fonts: Promise<unknown> | undefined;
/** Markanın yazı tipleri ilk çizimden önce iner: yavaş makinede ölçüler yedek yazı tipiyle alınmaz. Ölçüsü ayarlı yedek (`local`) her makinede bulunmaz, WebKit onu yükleyemeyince söz bozulur. */
const loadFonts = () => (fonts ??= Promise.allSettled([...document.fonts].map((face) => face.load())));

/** Bileşeni sağlayıcının içinde çizer. İstenen anlar `play` içinde toplanır; hiçbiri çalmaz, süre 0 döner. Yarıda kesilen an `stop` ister. */
export async function render(ui: ReactNode, provider: Omit<AppProviderProps, 'children'> = {}) {
  const play = vi.fn((_moment: MomentName) => 0);
  const stop = vi.fn();
  const player = { play, stop };
  const wrap = (children: ReactNode) => (
    <AppProvider theme="light" contrast="normal" player={player} {...provider}>
      {children}
    </AppProvider>
  );
  await loadFonts();
  const screen = await renderPlain(wrap(ui));
  // Kimse ekranı görmeden değiştiremez. Kapla birlikte gelen ile sonradan gelen parça ilk kareyle ayrılır.
  const seen = new Promise(nextFrame);
  await takeKeyboard();
  return {
    ...screen,
    play,
    stop,
    update: async (next: ReactNode) => {
      await seen;
      return screen.rerender(wrap(next));
    },
  };
}

/** Süren, sonu olan hareketlerin bitişi. Belirirken yarı saydam duran yazının kontrastı bir an düşük ölçülür. */
const settled = (container: Element) =>
  Promise.allSettled(
    container
      .getAnimations({ subtree: true })
      .filter((animation) => animation.playState === 'running' && Number.isFinite(animation.effect?.getComputedTiming().endTime))
      .map((animation) => animation.finished),
  );

/** Açılan katman yerine oturunca döner. Kayarken art arda ölçülen iki öğe WebKit'te iki ayrı anın yerini verir. */
export const layerSettled = () =>
  expect
    .poll(() => {
      const layer = document.querySelector('.ds-overlay');
      const moving = layer?.getAnimations({ subtree: true }).filter((animation) => Number.isFinite(animation.effect!.getComputedTiming().endTime));
      return layer && getComputedStyle(layer).opacity === '1' && moving!.length === 0;
    })
    .toBe(true);

/** WCAG 2.2 AA denetimi. Bir sorun varsa hangi öğede olduğunu yazar. */
export async function expectNoAxeProblems(container: Element) {
  await document.fonts.ready;
  await settled(container);
  const { violations } = await axe.run(container, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'], rules: { region: { enabled: false }, 'page-has-heading-one': { enabled: false } } });
  expect(violations.map((v) => `${v.id}: ${v.help} → ${v.nodes.map((n) => n.html.slice(0, 160)).join(' | ')}`)).toEqual([]);
}

/** Öğenin dokunma alanı: görünen kutu ve `::after` ile genişletilen alan. */
function touchArea(element: Element) {
  const box = element.getBoundingClientRect();
  const after = getComputedStyle(element, '::after');
  const grows = after.content !== 'none' && after.position === 'absolute';
  return { width: grows ? Math.max(box.width, parseFloat(after.width)) : box.width, height: grows ? Math.max(box.height, parseFloat(after.height)) : box.height };
}

/** Dokunma alanının boyu. Tarayıcı kutuları 1/64 piksele yuvarlar: 47,98 kırk sekizdir. */
export function touchSize(element: Element) {
  const { width, height } = touchArea(element);
  return { width: Math.round(width * 10) / 10, height: Math.round(height * 10) / 10 };
}

/** Yan yana ya da alt alta duran dokunma alanlarının arasındaki en küçük boşluk. Görünen kutu değil, basılan alan ölçülür. */
export function touchGap(elements: Element[]) {
  const areas = elements.map((element) => {
    const box = element.getBoundingClientRect();
    // Alan yalnızca bir yana da uzayabilir: her kenarın payı kendi değerinden okunur.
    const after = getComputedStyle(element, '::after');
    const style = getComputedStyle(element);
    const line = { left: style.borderLeftWidth, right: style.borderRightWidth, top: style.borderTopWidth, bottom: style.borderBottomWidth };
    const grown = (side: keyof typeof line) => (after.content === 'none' ? 0 : Math.max(0, -parseFloat(after[side]) - parseFloat(line[side]) || 0));
    return { left: box.left - grown('left'), right: box.right + grown('right'), top: box.top - grown('top'), bottom: box.bottom + grown('bottom') };
  });
  const least = Math.min(...areas.slice(1).map((next, index) => Math.max(next.left - areas[index]!.right, next.top - areas[index]!.bottom)));
  // Tarayıcı kutuları 1/64 piksele yuvarlar: 7,99999 sekizdir.
  return Math.round(least * 64) / 64;
}
