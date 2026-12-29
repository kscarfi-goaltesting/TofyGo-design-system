import { hasCharacter } from '@ds/brand';
import type { HiddenObjectTarget } from '@ds/core';
import { getTokens } from '@ds/tokens/native';
import { useState } from 'react';
import { page, userEvent } from 'vitest/browser';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { rgbOf } from '../../test/color.ts';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { FeedbackBar } from '../FeedbackBar/FeedbackBar.tsx';
import { SafeAreaScreen } from '../SafeAreaScreen/SafeAreaScreen.tsx';
import { HiddenObject } from './HiddenObject.tsx';

const objects: HiddenObjectTarget[] = [
  { id: 'cup', text: 'cup', x: 0.1, y: 0.5, width: 0.01, height: 0.01 },
  { id: 'boat', text: 'boat', x: 0.05, y: 0.4, width: 0.5, height: 0.4 },
];
const game = (props: Partial<React.ComponentProps<typeof HiddenObject>> = {}) => (
  <div style={{ width: 400 }}>
    <HiddenObject label="Find the objects" scene="istanbul" alt="A ferry by the sea." objects={objects} {...props} />
  </div>
);
/** Sahnede bir yere dokunur; yer 0 ile 1 arası. */
const touch = (container: Element, x: number, y: number) => {
  const scene = container.querySelector<HTMLElement>('.ds-hidden-object__scene')!;
  return userEvent.click(scene, { position: { x: scene.offsetWidth * x, y: scene.offsetHeight * y } });
};
const said = (container: Element) => container.querySelector('[role=status]')!.textContent;
const box = (container: Element, part: string) => container.querySelector(`.ds-hidden-object__${part}`)!.getBoundingClientRect();

describe('HiddenObject', () => {
  afterEach(() => page.viewport(414, 896));

  it('sahnede bulunan nesne halka alır, listede işaretlenir, karakter o zaman gelir', async () => {
    const onFound = vi.fn();
    const { container, getByRole, play } = await render(game({ onFound }));
    await vi.waitFor(() => expectNoAxeProblems(container));
    expect(said(container)).toBe('Find the cup.');
    expect(container.querySelector('.ds-character-stage')).toBeNull();
    // Sıra beklenmez: aranan bardak ama bulunan vapur.
    await touch(container, 0.45, 0.6);
    expect(onFound).toHaveBeenCalledExactlyOnceWith('boat');
    expect(play).toHaveBeenCalledWith('object-found');
    expect(said(container)).toBe('You found the boat.');
    expect(container.querySelector('.ds-hidden-object__spot')!.getAttribute('data-status')).toBe('found');
    await expect.element(getByRole('button', { name: 'You found the boat.' })).toHaveAttribute('aria-disabled', 'true');
    expect(container.querySelector('.ds-character-stage') !== null).toBe(hasCharacter);
    expect(container.querySelector('.ds-hidden-object__scene .ds-character-stage')).toBeNull();
  });

  it('küçük nesne 48 px’lik alandan bulunur ve büyüğün önünde sayılır', async () => {
    const onFound = vi.fn();
    const { container } = await render(game({ onFound }));
    const scene = container.querySelector<HTMLElement>('.ds-hidden-object__scene')!;
    await userEvent.click(scene, { position: { x: scene.offsetWidth * 0.105 + 20, y: scene.offsetHeight * 0.505 + 20 } });
    expect(onFound).toHaveBeenCalledExactlyOnceWith('cup');
  });

  it('boş yere dokunmak ceza değildir: iz kalır, dördüncüde yeri gösterilir', async () => {
    const { container, play } = await render(game());
    await touch(container, 0.9, 0.1);
    expect(container.querySelector('.ds-hidden-object__trace')).not.toBeNull();
    expect(play).not.toHaveBeenCalled();
    expect(said(container)).toBe('Find the cup.');
    for (let count = 0; count < 3; count++) await touch(container, 0.9, 0.1);
    expect(said(container)).toBe('Look here for the cup.');
    expect(container.querySelector('.ds-hidden-object__spot')!.getAttribute('data-status')).toBe('hint');
  });

  it('klavyeyle aynı iş yapılır: seç, yerini gör, bul', async () => {
    const onDone = vi.fn();
    const { container } = await render(game({ onDone }));
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    expect(said(container)).toBe('Look here for the cup.');
    await userEvent.keyboard('{Enter}');
    expect(said(container)).toBe('You found the cup.');
    await userEvent.tab();
    await userEvent.keyboard('{Enter}{Enter}');
    expect(onDone).toHaveBeenCalledOnce();
    await vi.waitFor(() => expect(said(container)).toBe('You found them all.'), { timeout: 5000 });
    await vi.waitFor(() => expectNoAxeProblems(container));
  });

  it('listeden başka nesne aranır', async () => {
    const { container, getByRole } = await render(game());
    await userEvent.click(getByRole('button', { name: 'boat' }));
    expect(said(container)).toBe('Find the boat.');
    await expect.element(getByRole('button', { name: 'boat' })).toHaveAttribute('aria-current', 'true');
  });

  it('boş satır kalmaz: cümle resmin, kelimeler cümlenin hemen altındadır; karakter gelince ve oyun bitince liste kaymaz', async () => {
    const { container, getByRole } = await render(game());
    const { gap } = getTokens().hiddenObject;
    const { top } = box(container, 'list');
    expect(box(container, 'words').top - box(container, 'scene').bottom).toBe(gap);
    expect(top - box(container, 'words').bottom).toBe(gap);
    await touch(container, 0.45, 0.6);
    expect(box(container, 'list').top).toBe(top);
    await userEvent.dblClick(getByRole('button', { name: 'cup' }));
    await vi.waitFor(() => expect(said(container)).toBe('You found them all.'), { timeout: 5000 });
    expect(box(container, 'list').top).toBe(top);
  });

  it.runIf(hasCharacter)('karakter resmin alt kenarına basar ve dokunuşu almaz; iki köşede de aranan nesne varsa gelmez', async () => {
    const corner = (id: string, x: number): HiddenObjectTarget => ({ id, text: id, x, y: 0.7, width: 0.1, height: 0.2 });
    const { container, update } = await render(game());
    await touch(container, 0.45, 0.6);
    const [scene, figure] = [box(container, 'scene'), box(container, 'character')];
    expect(figure.bottom).toBeCloseTo(scene.bottom, 1);
    expect(figure.left).toBeGreaterThan(box(container, 'spot').right);
    expect(document.elementFromPoint((figure.left + scene.right) / 2, figure.bottom - 20)!.closest('.ds-hidden-object__scene')).not.toBeNull();
    // Saydam pay resmin dışına taşar ama sayfayı genişletmez.
    expect(figure.right).toBeGreaterThan(scene.right);
    expect(container.scrollWidth).toBe(container.clientWidth);
    await update(<div key="full">{game({ objects: [corner('hat', 0.02), corner('key', 0.45), corner('map', 0.88)] })}</div>);
    await touch(container, 0.5, 0.8);
    expect(said(container)).toBe('You found the key.');
    expect(container.querySelector('.ds-character-stage')).toBeNull();
  });

  it('yatay telefonda cümle ve kelimeler resmin yanındadır, hepsi ilk ekranda kalır', async () => {
    await page.viewport(844, 390);
    const names = ['teapot', 'umbrella', 'suitcase', 'boat'].map((text, index) => ({ ...objects[1]!, id: text, text, x: index / 4, width: 0.2 }));
    const { container } = await render(
      <SafeAreaScreen scroll>
        <HiddenObject label="Find the objects" scene="istanbul" alt="A ferry by the sea." objects={names} />
      </SafeAreaScreen>,
    );
    const [scene, words, list] = [box(container, 'scene'), box(container, 'words'), box(container, 'list')];
    expect(words.left).toBeGreaterThan(scene.right);
    expect(words.top).toBeCloseTo(scene.top, 0);
    // Kelimeler alta yaslanır: cümle uzayınca yerlerinden oynamazlar.
    expect(list.bottom).toBeCloseTo(scene.bottom, 0);
    expect(scene.height).toBeLessThanOrEqual(390 * 0.6 + 1);
  });

  it('yatay telefonda oyun bitince gelen çubuk resmi örtmez', async () => {
    await page.viewport(844, 390);
    function Played() {
      const [done, setDone] = useState(false);
      return (
        <SafeAreaScreen scroll footer={<FeedbackBar kind={done ? 'correct' : null} onAction={() => {}} />}>
          <div style={{ height: 100 }} />
          <HiddenObject label="Find the objects" scene="istanbul" alt="A ferry by the sea." objects={objects.slice(1)} onDone={() => setDone(true)} />
        </SafeAreaScreen>
      );
    }
    const { container, getByRole } = await render(<Played />);
    await touch(container, 0.3, 0.6);
    await expect.element(getByRole('button', { name: 'Next' })).toHaveFocus();
    // Çubuğun kutusu yerindedir, yalnız içi kayarak gelir.
    const covered = () => box(container, 'scene').bottom - container.querySelector('.ds-feedback-bar')!.getBoundingClientRect().top;
    await expect.poll(covered).toBeLessThanOrEqual(0);
    expect(box(container, 'scene').top).toBeGreaterThanOrEqual(0);
  });

  it('gösterilen ve bulunan nesnenin zemini koyu temada da açıktır, adı koyu yazılır', async () => {
    const { container } = await render(game(), { theme: 'dark' });
    const [cup] = container.querySelectorAll<HTMLElement>('.ds-hidden-object__item');
    for (const status of ['hint', 'found']) {
      cup!.click();
      await vi.waitFor(() => expect(cup!.getAttribute('data-status')).toBe(status));
      expect(getComputedStyle(cup!).color).toBe(rgbOf(getTokens({ theme: 'light' }).hiddenObject.text));
    }
  });

  it('nesnenin adı İngilizce, cümle arayüzün dilinde okunur', async () => {
    const { container } = await render(game(), { locale: 'tr' });
    const item = container.querySelector('.ds-hidden-object__item')!;
    expect(item.getAttribute('lang')).toBe('en');
    const line = container.querySelector('[role=status]')!;
    expect([...line.querySelectorAll('[lang=en]')].map((node) => node.textContent)).toEqual(['cup']);
    expect(line.textContent!.length).toBeGreaterThan(3);
    (item as HTMLElement).click();
    await vi.waitFor(() => expect(item.getAttribute('lang')).toBeNull());
    expect(document.getElementById(item.getAttribute('aria-labelledby')!)!.querySelector('[lang=en]')!.textContent).toBe('cup');
  });
});
