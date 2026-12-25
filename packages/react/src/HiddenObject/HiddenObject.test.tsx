import { hasCharacter } from '@ds/brand';
import type { HiddenObjectTarget } from '@ds/core';
import { getTokens } from '@ds/tokens/native';
import { userEvent } from 'vitest/browser';
import { describe, expect, it, vi } from 'vitest';
import { rgbOf } from '../../test/color.ts';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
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

describe('HiddenObject', () => {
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

  it('karakter gelince alttaki liste kaymaz', async () => {
    const { container } = await render(game());
    const list = container.querySelector<HTMLElement>('.ds-hidden-object__list')!;
    const top = list.getBoundingClientRect().top;
    await touch(container, 0.45, 0.6);
    expect(list.getBoundingClientRect().top).toBe(top);
  });

  it('karakterin yalnızca görünen boyu ayrılır; maskotu olmayan markada yer ayrılmaz', async () => {
    const { container } = await render(game());
    const [stage, words] = ['stage', 'words'].map((part) => container.querySelector(`.ds-hidden-object__${part}`)!.getBoundingClientRect().height);
    if (!hasCharacter) return expect(stage).toBe(words);
    expect(stage).toBeGreaterThan(words!);
    expect(stage).toBeLessThan(getTokens().characterStage.size.sm);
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
