import { hasCharacter } from '@ds/brand';
import { resetWarnings, soundChannels, type SoundChannel } from '@ds/core';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { createRecorder } from '../../../player/src/recorder.ts';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { SoundWelcome } from './SoundWelcome.tsx';

const storeOf = (on: Partial<Record<SoundChannel, boolean>> = {}) => {
  const { settings } = createRecorder({ settings: { effects: false, haptics: false, music: false, ...on } });
  return { ...settings, preview: vi.fn(() => 4000), channels: soundChannels };
};
const boxOf = (element: Element) => element.getBoundingClientRect();

describe('SoundWelcome', () => {
  afterEach(() => page.viewport(390, 800));

  it('açan cevap efektleri ve titreşimi açar, müziğe dokunmaz; çocuk cevabını duyar', async () => {
    const store = storeOf();
    const onDone = vi.fn();
    const { getByRole, play } = await render(<SoundWelcome store={store} onDone={onDone} />);
    await getByRole('button', { name: 'Turn sounds on' }).click();
    expect(store.get()).toEqual({ effects: true, haptics: true, music: false });
    expect(onDone.mock.calls).toEqual([[true]]);
    // Sesin dosyası ayar açılınca iner; cevap o gelince duyulur.
    await expect.poll(() => play.mock.calls.at(-1)).toEqual(['switch-on']);
  });

  it('efekt sesi olmayan uygulamada soru çizilmez, akış takılmaz', async () => {
    const onDone = vi.fn();
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    resetWarnings();
    const { container } = await render(<SoundWelcome store={{ ...storeOf(), channels: ['haptics'] }} onDone={onDone} />);
    await expect.poll(() => onDone.mock.calls).toEqual([[false]]);
    expect(container.textContent).toBe('');
    expect(warn).toHaveBeenCalledOnce();
    warn.mockRestore();
  });

  it('"Not now" hepsini kapatır', async () => {
    const store = storeOf({ effects: true, music: true });
    const onDone = vi.fn();
    const { getByRole } = await render(<SoundWelcome store={store} onDone={onDone} />);
    await getByRole('button', { name: 'Not now' }).click();
    expect(store.get()).toEqual({ effects: false, haptics: false, music: false });
    expect(onDone.mock.calls).toEqual([[false]]);
  });

  it('hiçbir ses kendiliğinden çalmaz; örnek yalnızca dokunuşla çalar ve seçim yerine geçmez', async () => {
    const store = storeOf();
    const onDone = vi.fn();
    const { getByRole, container } = await render(<SoundWelcome store={store} onDone={onDone} />);
    expect(store.preview).not.toHaveBeenCalled();
    await getByRole('button', { name: 'Hear a sound' }).click();
    expect(store.preview.mock.calls).toEqual([['effects']]);
    expect(container.querySelector('.ds-sample-button')!.hasAttribute('data-playing')).toBe(true);
    if (hasCharacter) await expect.poll(() => container.querySelector('.ds-character-stage')!.getAttribute('data-motion-name')).toBe('listen');
    else expect(container.querySelector('.ds-waveform')!.getAttribute('data-state')).toBe('playing');
    expect(store.get()).toEqual({ effects: false, haptics: false, music: false });
    expect(onDone).not.toHaveBeenCalled();
  });

  it('iki cevap aynı ağırlıktadır: aynı en, boy, zemin ve yazı', async () => {
    const { getByRole } = await render(<SoundWelcome store={storeOf()} onDone={() => {}} />);
    const look = (name: string) => {
      const button = getByRole('button', { name }).element();
      const { backgroundColor, color, borderColor } = getComputedStyle(button);
      const { width, height } = boxOf(button);
      return { width, height, backgroundColor, color, borderColor };
    };
    expect(look('Turn sounds on')).toEqual(look('Not now'));
  });

  it('küçük telefonda soru ve iki cevap ilk ekrandadır', async () => {
    await page.viewport(375, 667);
    const { container, getByText } = await render(<SoundWelcome store={storeOf()} onDone={() => {}} />);
    expect(boxOf(container.querySelector('.ds-sound-welcome')!).height).toBe(667);
    expect(boxOf(getByText('You can change this later.').element()).bottom).toBeLessThanOrEqual(667);
  });

  it('yatay telefonda soru, yan yana iki eşit cevap ve güvence ilk ekrandadır', async () => {
    const { container, getByRole, getByText } = await render(<SoundWelcome store={storeOf()} onDone={() => {}} />);
    for (const [width, height] of [[844, 390], [667, 375], [640, 360]] as const) {
      await page.viewport(width, height);
      expect(boxOf(container.querySelector('.ds-sound-welcome')!).height, `${width} × ${height}`).toBe(height);
      expect(boxOf(getByText('You can change this later.').element()).bottom).toBeLessThanOrEqual(height);
      const [on, off] = ['Turn sounds on', 'Not now'].map((name) => boxOf(getByRole('button', { name }).element()));
      for (const side of ['top', 'width', 'height'] as const) expect(off![side], side).toBeCloseTo(on![side], 0);
      expect(off!.left).toBeGreaterThan(on!.right);
      expect(boxOf(container.querySelector('.ds-sound-welcome__art')!).left).toBeGreaterThan(off!.right);
    }
  });

  it('geniş ekranda çizim sorunun yanına geçer, kart da ekranı kaplamaz', async () => {
    await page.viewport(1280, 800);
    const { container, update } = await render(<SoundWelcome store={storeOf()} onDone={() => {}} />);
    const beside = () => {
      const [art, side] = ['art', 'side'].map((part) => boxOf(container.querySelector(`.ds-sound-welcome__${part}`)!));
      return art!.left >= side!.right && Math.abs((art!.top + art!.bottom) / 2 - (side!.top + side!.bottom) / 2) < 1;
    };
    expect(beside()).toBe(true);
    await update(<SoundWelcome size="md" store={storeOf()} onDone={() => {}} />);
    expect(beside()).toBe(true);
    expect(boxOf(container.querySelector('.ds-sound-welcome')!).height).toBeLessThan(600);
  });

  it('klavyeyle önce örnek, sonra iki cevap gezilir; erişilebilirlik kurallarına uyar', async () => {
    const { container, getByRole } = await render(<SoundWelcome store={storeOf()} onDone={() => {}} />);
    for (const name of ['Hear a sound', 'Turn sounds on', 'Not now']) {
      await userEvent.tab();
      await expect.element(getByRole('button', { name })).toHaveFocus();
    }
    await expectNoAxeProblems(container);
  });
});
