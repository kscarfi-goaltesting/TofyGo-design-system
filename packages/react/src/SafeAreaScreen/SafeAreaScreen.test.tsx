import { page } from 'vitest/browser';
import { afterEach, describe, expect, it } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { ActionBar } from '../ActionBar/ActionBar.tsx';
import { Banner } from '../Banner/Banner.tsx';
import { Button } from '../Button/Button.tsx';
import { Heading } from '../Heading/Heading.tsx';
import { NavigationBar } from '../NavigationBar/NavigationBar.tsx';
import { PageHeader } from '../PageHeader/PageHeader.tsx';
import { Text } from '../Text/Text.tsx';
import { HomeIcon, PassportIcon } from '@ds/icons';
import { getTokens } from '@ds/tokens/native';
import { SafeAreaScreen } from './SafeAreaScreen.tsx';

const items = [
  { id: 'home', label: 'Home', icon: HomeIcon },
  { id: 'passport', label: 'Passport', icon: PassportIcon },
  { id: 'journey', label: 'Journey', icon: PassportIcon },
];
const menu = <NavigationBar items={items} value="home" testID="menu" />;

describe('SafeAreaScreen', () => {
  afterEach(() => page.viewport(390, 800));

  it('dış öğelere boy verilmese de ekranı doldurur, alt parça kenara dayanır', async () => {
    const screen = await render(
      <SafeAreaScreen testID="screen" footer={menu}>
        <Heading level={1}>My passport</Heading>
      </SafeAreaScreen>,
    );
    const box = screen.getByTestId('screen').element().getBoundingClientRect();
    expect(box.height).toBeGreaterThanOrEqual(window.innerHeight);
    const bar = screen.getByTestId('menu').element().getBoundingClientRect();
    expect(Math.round(bar.bottom)).toBe(Math.round(box.bottom));
    expect(Math.round(bar.width)).toBe(Math.round(box.width));
    await expectNoAxeProblems(screen.container);
  });

  it('uzun içerikte sayfa kayar, alt parça görünür kalır', async () => {
    const screen = await render(
      <SafeAreaScreen footer={menu}>
        {Array.from({ length: 40 }, (_, index) => (
          <Text key={index}>Stamp {index + 1}</Text>
        ))}
      </SafeAreaScreen>,
    );
    expect(document.documentElement.scrollHeight).toBeGreaterThan(window.innerHeight);
    expect(Math.round(screen.getByTestId('menu').element().getBoundingClientRect().bottom)).toBeLessThanOrEqual(window.innerHeight);
  });

  it('tepedeki haber kenardan kenara durur ve sayfayla kayar, gidince içerik onun yerine gelir', async () => {
    await page.viewport(1400, 800);
    const at = (banner: boolean) => (
      <SafeAreaScreen testID="screen" banner={banner && <Banner title="No internet right now." testID="banner" />}>
        {Array.from({ length: 40 }, (_, index) => (
          <Text key={index}>Stamp {index + 1}</Text>
        ))}
      </SafeAreaScreen>
    );
    const { container, update } = await render(at(true));
    const place = (selector: string) => container.querySelector(selector)!.getBoundingClientRect();
    const first = place('.ds-safe-area-screen__content .ds-text');
    expect(place('.ds-banner').width).toBe(place('.ds-safe-area-screen').width);
    expect(place('.ds-banner').top).toBe(0);
    expect(first.top - place('.ds-banner').bottom).toBe(getTokens({ theme: 'light' }).safeAreaScreen.padding.wide);
    window.scrollTo({ top: 200, behavior: 'instant' });
    expect(place('.ds-banner').top).toBe(-200);
    window.scrollTo({ top: 0, behavior: 'instant' });
    const text = container.querySelector('.ds-safe-area-screen__content .ds-text');
    await update(at(false));
    expect(container.querySelector('.ds-safe-area-screen__content .ds-text')).toBe(text);
    expect(place('.ds-safe-area-screen__content .ds-text').top).toBe(getTokens({ theme: 'light' }).safeAreaScreen.padding.wide);
  });

  it('iki alt çubuk alt alta durur, sayfa kayarken ikisi de ekranın dibinde kalır', async () => {
    const stamps = Array.from({ length: 40 }, (_, index) => <Text key={index}>Stamp {index + 1}</Text>);
    const action = (
      <ActionBar testID="action">
        <Button>Give a stamp</Button>
      </ActionBar>
    );
    const both = (
      <>
        {action}
        {menu}
      </>
    );
    const screen = await render(<SafeAreaScreen footer={both}>{stamps}</SafeAreaScreen>);
    const box = (id: string) => screen.getByTestId(id).element().getBoundingClientRect();
    // Klavyeyle gelinen öğenin altında bırakılan yer: çubukların boyu ve odak halkasının payı.
    const kept = () => Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingBlockEnd) || 0;
    const [one, two] = [box('menu').height, box('menu').height + box('action').height];
    for (const top of [0, 300, document.documentElement.scrollHeight]) {
      window.scrollTo(0, top);
      expect(box('menu').bottom).toBeCloseTo(window.innerHeight, 0);
      expect(box('action').bottom).toBeCloseTo(box('menu').top, 0);
      expect(box('action').width).toBe(document.documentElement.clientWidth);
    }
    expect(kept()).toBeCloseTo(two + 7, 0);
    // Küçük ekranın yarısından yükseklerse ikisi birlikte sayfanın sonuna iner, hiçbir şeyi örtmez.
    await page.viewport(390, 280);
    window.scrollTo(0, 0);
    await expect.poll(() => box('action').top).toBeGreaterThan(window.innerHeight);
    expect(box('action').bottom).toBeCloseTo(box('menu').top, 0);
    expect(kept()).toBeLessThan(8);
    // Tek kalan çubuk yine kendisi yapışır; ikincisi gelince yeniden birlikte dururlar.
    await page.viewport(390, 800);
    await screen.update(<SafeAreaScreen footer={menu}>{stamps}</SafeAreaScreen>);
    expect(getComputedStyle(screen.getByTestId('menu').element()).position).toBe('sticky');
    // Pencerenin boyu yeni değişti: WebKit yapışan çubuğun yerini bir sonraki karede verir.
    await expect.poll(() => box('menu').bottom).toBeCloseTo(window.innerHeight, 0);
    await expect.poll(kept).toBeCloseTo(one + 7, 0);
    await screen.update(<SafeAreaScreen footer={both}>{stamps}</SafeAreaScreen>);
    await expect.poll(kept).toBeCloseTo(two + 7, 0);
    expect(box('action').bottom).toBeCloseTo(box('menu').top, 0);
    window.scrollTo(0, 0);
  });

  it('geniş ekranda içerik 680 pikselde durur ve ortalanır', async () => {
    await page.viewport(1280, 800);
    const screen = await render(
      <SafeAreaScreen>
        <div data-testid="inside">Istanbul</div>
      </SafeAreaScreen>,
    );
    const inside = screen.getByTestId('inside').element().getBoundingClientRect();
    expect(inside.width).toBe(680);
    expect(Math.round(inside.left + inside.right)).toBe(document.documentElement.clientWidth);
    await screen.update(
      <SafeAreaScreen width="wide">
        <div data-testid="inside">Class 4B</div>
      </SafeAreaScreen>,
    );
    expect(screen.getByTestId('inside').element().getBoundingClientRect().width).toBe(1280 - 2 * getTokens({ theme: 'light' }).safeAreaScreen.padding.wide);
  });

  it('tablette kenar genişler, yatay telefonda dar kalır; alttaki çubuk içerikle aynı kenarda başlar', async () => {
    const { narrow, wide } = getTokens({ theme: 'light' }).safeAreaScreen.padding;
    expect(wide).toBeGreaterThan(narrow);
    for (const [width, height, side] of [[390, 800, narrow], [844, 390, narrow], [640, 900, wide]] as const) {
      await page.viewport(width, height);
      await expect.poll(() => [window.innerWidth, window.innerHeight]).toEqual([width, height]);
      const screen = await render(
        <SafeAreaScreen width="wide" footer={<ActionBar testID="bar" children={<Button testID="action">Check</Button>} secondary={<Button variant="quiet" testID="skip">Skip</Button>} />}>
          <div data-testid="inside">Istanbul</div>
        </SafeAreaScreen>,
      );
      expect(screen.getByTestId('inside').element().getBoundingClientRect().left).toBe(side);
      const bar = getComputedStyle(screen.getByTestId('bar').element());
      expect([bar.paddingInlineStart, bar.paddingInlineEnd]).toEqual([`${side}px`, `${side}px`]);
      await screen.unmount();
    }
  });

  it('içerik sayfanın ana bölgesidir, menü dışındadır; sayfanın kendi ana bölgesi varsa ikincisi açılmaz', async () => {
    const screen = (
      <SafeAreaScreen footer={menu}>
        <Heading level={1}>My passport</Heading>
      </SafeAreaScreen>
    );
    const { container, getByRole, update } = await render(screen);
    expect(getByRole('main').element().contains(getByRole('heading').element())).toBe(true);
    expect(getByRole('main').element().contains(getByRole('navigation').element())).toBe(false);
    await update(<main>{screen}</main>);
    expect(container.querySelectorAll('main, [role="main"]')).toHaveLength(1);
  });

  it('ekranın sayfa başlığı ikinci bir üst bölge sayılmaz', async () => {
    const { container } = await render(
      <SafeAreaScreen>
        <PageHeader title="My passport" />
      </SafeAreaScreen>,
    );
    await expectNoAxeProblems(container);
  });
});
