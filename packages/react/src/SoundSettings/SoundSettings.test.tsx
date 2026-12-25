import { ControlGroupContext, controlShapes, resetWarnings, soundChannels, type SoundChannel } from '@ds/core';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { createRecorder } from '../../../player/src/recorder.ts';
import { expectNoAxeProblems, render, touchGap, touchSize } from '../../test/render.tsx';
import { SoundSettings } from './SoundSettings.tsx';

/** Oynatıcının gerçek ayarları. Kanalları test söyler: markanın ya da tarayıcının eksiği sonucu değiştirmez. */
const storeOf = (on: Partial<Record<SoundChannel, boolean>> = {}, channels: readonly SoundChannel[] = soundChannels) => {
  const { settings } = createRecorder({ settings: { effects: false, haptics: false, ...on } });
  return { ...settings, preview: vi.fn(() => 0), channels, missing: soundChannels.filter((channel) => !channels.includes(channel)) };
};
const within = (width: number, store: ReturnType<typeof storeOf>) => (
  <div style={{ inlineSize: width }}>
    <SoundSettings store={store} />
  </div>
);
const boxOf = (element: Element) => element.getBoundingClientRect();

afterEach(() => {
  vi.restoreAllMocks();
});

describe('SoundSettings', () => {
  it('anahtar kendi kanalını açar ve kapatır, öbürlerine dokunmaz', async () => {
    const store = storeOf({ music: true });
    const { getByRole } = await render(<SoundSettings store={store} />);
    const vibration = getByRole('switch', { name: 'Vibration' });
    await expect.element(vibration).not.toBeChecked();
    await userEvent.click(vibration, { force: true });
    expect(store.get()).toEqual({ effects: false, haptics: true, music: true });
    await expect.element(vibration).toBeChecked();
    await userEvent.click(vibration, { force: true });
    expect(store.get()).toEqual({ effects: false, haptics: false, music: true });
    expect(store.preview).not.toHaveBeenCalled();
  });

  it('uygulamada olmayan kanalın satırı yoktur; cihazın yapamadığı kanalın adı durur', async () => {
    const store = { ...storeOf({}, ['effects']), missing: ['haptics'] as const };
    const { getByRole, getByText } = await render(<SoundSettings store={store} />);
    expect(getByRole('switch').all()).toHaveLength(1);
    await expect.element(getByText('Vibration')).toBeVisible();
    await expect.element(getByText('Music')).not.toBeInTheDocument();
  });

  it('buton kapalı kanaldan da örnek ister, ayarı değiştirmez; kendi sesi örneğin başını örtmez', async () => {
    const store = storeOf();
    const { getByRole, play } = await render(<SoundSettings store={store} />);
    for (const name of ['Try: Sound effects', 'Try: Vibration', 'Try: Music']) await userEvent.click(getByRole('button', { name }));
    expect(store.preview.mock.calls).toEqual([['effects'], ['haptics'], ['music']]);
    expect(store.get()).toEqual({ effects: false, haptics: false, music: false });
    expect(play.mock.calls).toEqual([['listen'], ['listen'], ['listen']]);
  });

  it('örnek sürerken yalnızca basılan butonun izi açıktır, sonra kapanır', async () => {
    const { getByRole, container } = await render(<SoundSettings store={storeOf()} />);
    const playing = () => [...container.querySelectorAll('.ds-sample-button')].map((button) => button.hasAttribute('data-playing'));
    expect(playing()).toEqual([false, false, false]);
    await userEvent.click(getByRole('button', { name: 'Try: Sound effects' }));
    await expect.poll(playing).toEqual([true, false, false]);
    await userEvent.click(getByRole('button', { name: 'Try: Music' }));
    await expect.poll(playing).toEqual([false, false, true]);
    await expect.poll(playing, { timeout: 4000 }).toEqual([false, false, false]);
  });

  it('cihazda olmayan kanal gizlenmez: adı ve nedeni yazar, anahtarı ve butonu yoktur', async () => {
    const { getByText, getByRole, container } = await render(<SoundSettings store={storeOf({}, ['effects', 'music'])} />);
    await expect.element(getByText('Not on this device.')).toBeVisible();
    await expect.element(getByText('Vibration')).toBeVisible();
    expect(getByRole('switch').elements()).toHaveLength(2);
    expect(getByRole('button').elements()).toHaveLength(2);
    // İki söz ayrı satırlardadır, okuyucu onları bitişik okumaz.
    expect(container.querySelector('.ds-sound-settings__note')).toHaveTextContent('Vibration Not on this device.');
  });

  it('ayar başka yerden değişince ekran da değişir', async () => {
    const store = storeOf();
    const { getByRole } = await render(<SoundSettings store={store} />);
    store.set({ effects: true });
    await expect.element(getByRole('switch', { name: 'Sound effects' })).toBeChecked();
    await expect.element(getByRole('switch', { name: 'Music' })).not.toBeChecked();
  });

  it('`store` verilmezse sağlayıcının oynatıcısındaki ayarı okur', async () => {
    const settings = storeOf({ haptics: true });
    const { getByRole } = await render(<SoundSettings />, { player: { play: () => 0, settings } });
    await expect.element(getByRole('switch', { name: 'Vibration' })).toBeChecked();
    await userEvent.click(getByRole('switch', { name: 'Sound effects' }), { force: true });
    expect(settings.get()).toEqual({ effects: true, haptics: true, music: false });
  });

  it('oynatıcı yoksa üçü de kapalıdır ve basılmaz; geliştirici bir kez uyarılır', async () => {
    resetWarnings();
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const { getByRole, update } = await render(<SoundSettings />);
    await update(<SoundSettings />);
    expect(warn).toHaveBeenCalledOnce();
    expect(warn.mock.calls[0]![0]).toContain('store');
    const controls = [...getByRole('switch').elements(), ...getByRole('button').elements()];
    expect(controls).toHaveLength(6);
    for (const control of getByRole('switch').elements()) expect(control).toBeDisabled();
    for (const control of getByRole('switch').elements()) expect(control).not.toBeChecked();
    for (const control of getByRole('button').elements()) expect(control).toHaveAttribute('aria-disabled', 'true');
  });

  it('kelimenin sesinin bunlara bağlı olmadığını yazar', async () => {
    const { getByText } = await render(<SoundSettings store={storeOf()} />);
    await expect.element(getByText('Words always play when you tap Listen.')).toBeVisible();
  });

  it.each([320, 600])('sözün üstünde çizgi yoktur, çizginin yeri de boş kalmaz: %i px', async (width) => {
    const { container } = await render(within(width, storeOf()));
    const rows = [...container.querySelectorAll('.ds-sound-settings__row')];
    const above = (row: Element) => boxOf(row).top - boxOf(row.previousElementSibling!).bottom;
    const [, haptics, music, words] = rows;
    // İki ayarın arası: boşluk, çizgi, boşluk. Sözün üstünde tek boşluk.
    const line = parseFloat(getComputedStyle(music!, '::before').blockSize);
    expect(above(haptics!)).toBe(above(music!));
    expect(above(words!)).toBe((above(music!) - line) / 2);
    expect(getComputedStyle(words!, '::before').content).toBe('none');
  });

  it('geniş kapta buton başta, anahtar sondadır; adlar alt alta aynı hizada başlar', async () => {
    const { getByRole, getByText, container } = await render(within(600, storeOf({}, ['effects', 'music'])));
    const button = boxOf(getByRole('button', { name: 'Try: Sound effects' }).element());
    const row = boxOf(getByRole('switch', { name: 'Sound effects' }).element());
    expect(button.left).toBe(boxOf(container.querySelector('.ds-sound-settings')!).left);
    expect(button.right).toBeLessThan(row.left);
    expect(Math.abs(button.top + button.height / 2 - (row.top + row.height / 2))).toBeLessThanOrEqual(1);
    const names = ['Sound effects', 'Vibration', 'Music', 'Words always play when you tap Listen.'].map((text) => boxOf(getByText(text, { exact: true }).element()).left);
    expect(new Set(names).size).toBe(1);
    // Anahtarlar satırın sonunda, alt alta.
    expect(new Set([...container.querySelectorAll('.ds-switch')].map((control) => boxOf(control).right))).toEqual(new Set([boxOf(container.querySelector('.ds-sound-settings')!).right]));
  });

  it('dar kapta buton satırın altına iner ve yazıyla aynı hizada başlar', async () => {
    const { getByRole, getByText } = await render(within(320, storeOf()));
    const button = boxOf(getByRole('button', { name: 'Try: Music' }).element());
    const row = boxOf(getByRole('switch', { name: 'Music' }).element());
    expect(button.top).toBeGreaterThan(row.bottom);
    expect(button.left).toBe(boxOf(getByText('Music', { exact: true }).element()).left);
  });

  it.each(controlShapes)('dokunma alanı en az 48 px, arası en az 8 px: %s', async (shape) => {
    for (const width of [272, 600]) {
      const { container, unmount } = await render(<ControlGroupContext value={{ shape }}>{within(width, storeOf())}</ControlGroupContext>);
      for (const row of container.querySelectorAll('.ds-sound-settings__row:not(.ds-sound-settings__note)')) {
        const targets = [row.querySelector('.ds-choice')!, row.querySelector('.ds-button')!].sort((one, two) => boxOf(one).top - boxOf(two).top || boxOf(one).left - boxOf(two).left);
        for (const target of targets) {
          expect(touchSize(target).width).toBeGreaterThanOrEqual(48);
          expect(touchSize(target).height).toBeGreaterThanOrEqual(48);
        }
        const inOrder = width === 600 ? targets.sort((one, two) => boxOf(one).left - boxOf(two).left) : targets;
        expect(touchGap(inOrder)).toBeGreaterThanOrEqual(8);
      }
      await unmount();
    }
  });

  // Safari ve Firefox `reading-flow`u tanımaz: orada kaynaktaki sıra kalır.
  it.skipIf(!CSS.supports('reading-flow', 'grid-rows'))('klavye gözün gördüğü sırayla gezer: geniş kapta önce buton, dar kapta önce anahtar', async () => {
    for (const width of [600, 320]) {
      const { getByRole, unmount } = await render(within(width, storeOf()));
      const button = getByRole('button', { name: 'Try: Sound effects' });
      const control = getByRole('switch', { name: 'Sound effects' });
      const order = width === 600 ? [button, control] : [control, button];
      for (const next of order) {
        await userEvent.keyboard('{Tab}');
        await expect.element(next).toHaveFocus();
      }
      await unmount();
    }
  });

  it('Türkçe uzun sözler dar kapta ve iki kat yazıda taşmaz', async () => {
    document.documentElement.style.fontSize = '200%';
    try {
      const { container } = await render(within(272, storeOf({}, ['effects', 'music'])), { locale: 'tr' });
      const root = container.querySelector('.ds-sound-settings')!;
      expect(root.parentElement!.scrollWidth).toBe(272);
      for (const part of root.querySelectorAll('.ds-button, .ds-sound-settings__note, .ds-switch')) expect(boxOf(part).right).toBeLessThanOrEqual(boxOf(root).right + 1);
    } finally {
      document.documentElement.style.fontSize = '';
    }
  });

  it.each([272, 600])('erişilebilirlik sorunu yok: %i px', async (width) => {
    const { container } = await render(within(width, storeOf({ effects: true }, ['effects', 'music'])));
    await expectNoAxeProblems(container);
  });
});
