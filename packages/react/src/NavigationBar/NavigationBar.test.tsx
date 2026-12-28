import { userEvent } from 'vitest/browser';
import { describe, expect, it, vi } from 'vitest';
import { navigationBarSizes } from '@ds/core';
import { GamepadIcon, HomeIcon, PassportIcon, PassportStampIcon } from '@ds/icons';
import { expectNoAxeProblems, render, touchGap, touchSize } from '../../test/render.tsx';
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
    const { getByRole, play } = await render(<NavigationBar items={items} value="home" onChange={onChange} />);
    await userEvent.click(getByRole('button', { name: 'Games' }));
    await userEvent.click(getByRole('button', { name: 'Home' }));
    expect(onChange.mock.calls).toEqual([['games'], ['home']]);
    expect(play.mock.calls).toEqual([['tap'], ['tap']]);
  });

  it('menüden açılan sayfa başından başlar; adresi olan öğede bunu yönlendirici yapar', async () => {
    const page = (href?: string) => (
      <div data-testid="scroller" style={{ blockSize: 300, overflow: 'auto' }}>
        <div style={{ blockSize: 900 }} />
        <NavigationBar items={items.map((item) => ({ ...item, href }))} value="home" onChange={() => {}} />
      </div>
    );
    const { getByTestId, getByRole, update } = await render(page());
    const scroller = getByTestId('scroller').element();
    // Doğrudan basılır: Safari'yi süren araç, yapışkan öğeye basmadan önce kutuyu kendisi kaydırıyor.
    const press = (role: 'button' | 'link') => (getByRole(role, { name: 'Games' }).element() as HTMLElement).click();
    scroller.scrollTop = 200;
    press('button');
    expect(scroller.scrollTop).toBe(0);
    await update(page('#games'));
    scroller.scrollTop = 200;
    press('link');
    expect(scroller.scrollTop).toBe(200);
  });

  it('klavyeyle gezilir: Tab her öğede durur, Enter ve Boşluk açar', async () => {
    const onChange = vi.fn();
    await render(<NavigationBar items={items} value="home" onChange={onChange} />);
    await userEvent.keyboard('{Tab}{Tab}{Enter}{Tab} ');
    expect(onChange.mock.calls).toEqual([['games'], ['passport']]);
  });

  it('seçilince hiçbir öğe yerinden oynamaz ve genişlemez', async () => {
    const { container, update } = await render(<NavigationBar items={items} value="home" />);
    const boxes = () => [...container.querySelectorAll('.ds-navigation__label')].map((label) => JSON.stringify(label.getBoundingClientRect()));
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
      for (const item of container.querySelectorAll<HTMLElement>('.ds-navigation__item')) {
        expect(touchSize(item).height).toBeGreaterThanOrEqual(size === 'lg' ? 80 : 64);
        // WebKit kesirli genişliğin birini yukarı, öbürünü aşağı yuvarlar.
        expect(item.scrollWidth).toBeLessThanOrEqual(item.clientWidth + 1);
      }
      expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(innerWidth);
      await unmount();
    }
  });

  it('hiçbir kelime ortadan bölünmez: dar telefonda yanındakinden yer alır, büyük yazıda öğeler iki satıra iner', async () => {
    const labels = ['Ana sayfa', 'Yolculuk', 'Oyunlar', 'Pasaport', 'Ben'];
    const bar = (width: number) => (
      <div style={{ width }}>
        <NavigationBar items={labels.map((label) => ({ id: label, label, icon: HomeIcon }))} value="Ben" size="lg" />
      </div>
    );
    await document.fonts.ready;
    /** Beş öğenin yan yana isteği: en uzun kelimeleri ya da 48 px, aralarda 8 px. Geniş harfli font daha çok yer ister. Sayılar token'dan okunmaz: çubuğun payı büyürse sınav düşer. */
    const needed = (font: string) => {
      const measure = document.createElement('canvas').getContext('2d')!;
      measure.font = font;
      const widths = labels.map((label) => Math.max(48, ...label.split(' ').map((word) => measure.measureText(word).width)));
      return widths.reduce((sum, width) => sum + width, 8 * (labels.length - 1));
    };
    let font = '';
    const rows = async (width: number, text: string) => {
      document.documentElement.style.fontSize = text;
      const { container, unmount } = await render(bar(width));
      const list = container.querySelector('.ds-navigation-bar__list')!;
      font = getComputedStyle(container.querySelector('.ds-navigation__label')!).font;
      expect(list.scrollWidth, `${width} px, ${text}`).toBeLessThanOrEqual(list.clientWidth);
      for (const label of container.querySelectorAll('.ds-navigation__label')) {
        const words = document.createRange();
        words.selectNodeContents(label);
        // En çok kelime sayısı kadar satır: fazlası bölünmüş kelimedir.
        expect(words.getClientRects().length, `${label.textContent}, ${width} px, ${text}`).toBeLessThanOrEqual(label.textContent.split(' ').length);
      }
      const tops = new Set([...container.querySelectorAll('li')].map((item) => Math.round(item.getBoundingClientRect().top)));
      await unmount();
      return tops.size;
    };
    try {
      expect(await rows(360, '')).toBe(1);
      expect(await rows(320, '')).toBe(needed(font) <= 320 ? 1 : 2);
      expect(await rows(360, '200%')).toBeGreaterThan(1);
      expect(await rows(320, '200%')).toBeGreaterThan(1);
    } finally {
      document.documentElement.style.fontSize = '';
    }
  });

  it('beş öğede sekiz harfli kelime 375 piksellik telefonda bölünmez', async () => {
    const { getByText } = await render(
      <div style={{ width: 375 }}>
        <NavigationBar items={['Yolculuk', 'Oyunlar', 'Pasaport', 'Kelime', 'Ben'].map((label) => ({ id: label, label, icon: HomeIcon }))} value="Ben" size="lg" />
      </div>,
    );
    await document.fonts.ready;
    const label = getByText('Pasaport').element();
    expect(label.getBoundingClientRect().height).toBeLessThan(1.5 * parseFloat(getComputedStyle(label).lineHeight));
  });

  it('dokunma alanları arasında en az 8 piksel kalır, en küçük telefonda beş öğeyle de', async () => {
    const five = [...items, { id: 'words', label: 'Words', icon: HomeIcon }, { id: 'me', label: 'Me', icon: HomeIcon }];
    for (const size of navigationBarSizes) {
      const { container, unmount } = await render(
        <div style={{ width: 320 }}>
          <NavigationBar items={five} value="home" size={size} />
        </div>,
      );
      expect(touchGap([...container.querySelectorAll('button')]), size).toBeGreaterThanOrEqual(8);
      await unmount();
    }
  });
});
