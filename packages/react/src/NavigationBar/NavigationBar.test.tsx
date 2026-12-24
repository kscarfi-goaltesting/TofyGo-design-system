import { userEvent } from 'vitest/browser';
import { describe, expect, it, vi } from 'vitest';
import { navigationBarSizes } from '@tofygo/core';
import { GamepadIcon, HomeIcon, PassportIcon, PassportStampIcon } from '@tofygo/icons';
import { expectNoAxeProblems, render, touchSize } from '../../test/render.tsx';
import { NavigationBar } from './NavigationBar.tsx';

const items = [
  { id: 'home', label: 'Home', icon: HomeIcon },
  { id: 'games', label: 'Games', icon: GamepadIcon },
  { id: 'passport', label: 'Passport', icon: PassportIcon, selectedIcon: PassportStampIcon, notice: 'New stamp' },
];
const settled = (container: Element) => expect.poll(() => container.getAnimations({ subtree: true }).length).toBe(0);

describe('NavigationBar', () => {
  it('adı olan bir menüdür; bulunulan sayfa ve noktanın sözü okunur', async () => {
    const { getByRole, container } = await render(<NavigationBar items={items} value="home" />);
    await expect.element(getByRole('navigation', { name: 'Main' })).toBeVisible();
    await expect.element(getByRole('button', { name: 'Home' })).toHaveAttribute('aria-current', 'page');
    await expect.element(getByRole('button', { name: 'Games' })).not.toHaveAttribute('aria-current');
    await expect.element(getByRole('button', { name: 'Passport (New stamp)' })).toBeVisible();
    await settled(container);
    await expectNoAxeProblems(container);
  });

  it('dokununca haber verir ve ses ister; bulunulan sayfaya basınca da haber verir', async () => {
    const onChange = vi.fn();
    const { getByRole, onSound, onHaptic } = await render(<NavigationBar items={items} value="home" onChange={onChange} />);
    await userEvent.click(getByRole('button', { name: 'Games' }));
    await userEvent.click(getByRole('button', { name: 'Home' }));
    expect(onChange.mock.calls).toEqual([['games'], ['home']]);
    expect(onSound.mock.calls).toEqual([['tap'], ['tap']]);
    expect(onHaptic).toHaveBeenCalledWith('tap');
  });

  it('klavyeyle gezilir: Tab her öğede durur, Enter ve Boşluk açar', async () => {
    const onChange = vi.fn();
    await render(<NavigationBar items={items} value="home" onChange={onChange} />);
    await userEvent.keyboard('{Tab}{Tab}{Enter}{Tab} ');
    expect(onChange.mock.calls).toEqual([['games'], ['passport']]);
  });

  it('seçilince hiçbir öğe yerinden oynamaz ve genişlemez', async () => {
    const { container, update } = await render(<NavigationBar items={items} value="home" />);
    const boxes = () => [...container.querySelectorAll('.tg-navigation__label')].map((label) => JSON.stringify(label.getBoundingClientRect()));
    const before = boxes();
    await update(<NavigationBar items={items} value="passport" />);
    await settled(container);
    expect(boxes()).toEqual(before);
  });

  it('adresi olan öğe gerçek bağlantıdır; geçişi uygulama yapıyorsa sayfa yenilenmez', async () => {
    const onChange = vi.fn();
    const { getByRole } = await render(<NavigationBar items={items.map((item) => ({ ...item, href: `#${item.id}` }))} value="home" onChange={onChange} />);
    const link = getByRole('link', { name: 'Games' });
    await expect.element(link).toHaveAttribute('href', '#games');
    await expect.element(getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page');
    await userEvent.click(link);
    expect(onChange).toHaveBeenCalledWith('games');
    expect(location.hash).toBe('');
  });

  it('çocuk ekranında uygulamanın dışına açılan bağlantı olmaz', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const outside = items.map((item) => ({ ...item, href: `https://example.com/${item.id}` }));
    const { container, update } = await render(<NavigationBar items={outside} value="home" />);
    expect(container.querySelector('a')).toBeNull();
    expect(warn).toHaveBeenCalled();
    await update(<NavigationBar items={items} value="home" />);
    warn.mockRestore();
  });

  it('boylar ölçekle aynıdır, uzun kelime taşmaz', async () => {
    const long = ['Ana sayfa', 'Yolculuk', 'Oyunlar', 'Pasaport', 'Kelimeler'].map((label) => ({ id: label, label, icon: HomeIcon }));
    for (const size of navigationBarSizes) {
      const { container, unmount } = await render(<NavigationBar items={long} value="Oyunlar" size={size} />);
      for (const item of container.querySelectorAll<HTMLElement>('.tg-navigation__item')) {
        expect(touchSize(item).height).toBeGreaterThanOrEqual(size === 'lg' ? 80 : 64);
        expect(item.scrollWidth).toBeLessThanOrEqual(item.clientWidth);
      }
      expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(innerWidth);
      await unmount();
    }
  });
});
