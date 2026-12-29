import { afterEach, describe, expect, it, vi } from 'vitest';
import { wordNames } from '@ds/art';
import { hasCharacter } from '@ds/brand';
import { offlineStateSizes } from '@ds/core';
import { GamepadIcon, WifiOffIcon } from '@ds/icons';
import { page, userEvent } from 'vitest/browser';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { NavigationBar } from '../NavigationBar/NavigationBar.tsx';
import { SafeAreaScreen } from '../SafeAreaScreen/SafeAreaScreen.tsx';
import { OfflineState } from './OfflineState.tsx';

/** Karakterin çizimi ağdan gelir: test ne istendiğini yazar, ne zaman ineceğine de o karar verir. */
const network = vi.hoisted(() => {
  let open = () => {};
  const opened = new Promise<void>((resolve) => (open = resolve));
  return { asked: [] as string[], open, opened: opened as Promise<unknown>, hasBench: true };
});
vi.mock('@ds/art', async (original) => {
  const art = await original<typeof import('@ds/art')>();
  const loadPose: typeof art.loadPose = (pose) => {
    network.asked.push(pose);
    return network.opened.then(() => art.loadPose(pose));
  };
  // Mola çizimi olmayan marka: adı listede yoktur.
  const wordNames = new Proxy(art.wordNames, { get: (names, key) => (key === 'includes' ? (name: string) => (names as readonly string[]).includes(name) && (name !== 'bench' || network.hasBench) : Reflect.get(names, key)) });
  return { ...art, loadPose, wordNames };
});

/** Marka mola bankını çizmiş mi? */
const drawsBench = (wordNames as readonly string[]).includes('bench');

describe('OfflineState', () => {
  afterEach(() => vi.restoreAllMocks());

  it('çizimi ekran açılmadan iner; inmeden bağlantı kesildiyse yerinde ikon durur', async () => {
    await expect.poll(() => network.asked).toEqual(hasCharacter ? ['offline'] : []);
    vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(false);
    const drawn = async () => {
      const { container, unmount } = await render(<OfflineState size="full" onRetry={() => {}} />);
      const found = { character: container.querySelector('[data-pose="offline"]') !== null, icon: container.querySelector('.ds-empty-state__place') !== null };
      await unmount();
      return found;
    };
    expect(await drawn()).toEqual({ character: false, icon: true });
    network.open();
    await expect.poll(drawn).toEqual({ character: hasCharacter, icon: !hasCharacter });
  });

  it('kablosuz ağ var ama internet yoksa inemeyen çizimin yeri boş kalmaz', async () => {
    const { opened } = network;
    network.opened = Promise.reject(new Error('internet yok'));
    network.opened.catch(() => {});
    // Dosyanın ikinci kopyası: çizimi baştan ister.
    const copy = './OfflineState.tsx?ikinci';
    const { OfflineState: Second } = (await import(/* @vite-ignore */ copy)) as typeof import('./OfflineState.tsx');
    network.opened = opened;
    expect(navigator.onLine).toBe(true);
    const { container } = await render(<Second size="full" onRetry={() => {}} />);
    expect(container.querySelector('.ds-empty-state__place')).not.toBeNull();
  });

  it.each(offlineStateSizes)('%s boyunda ne olduğunu yazar, buton yeniden dener', async (size) => {
    const onRetry = vi.fn();
    const screen = await render(<OfflineState size={size} description="Your stamps are still here." onRetry={onRetry} />);
    await expect.element(screen.getByRole('region', { name: 'No internet right now.' })).toBeVisible();
    await expect.element(screen.getByText('Your stamps are still here.')).toBeVisible();
    await userEvent.keyboard('{Tab}{Enter}');
    expect(onRetry).toHaveBeenCalledOnce();
    await expectNoAxeProblems(screen.container);
  });

  it('denerken ikinci dokunuşu saymaz, odak butonda kalır, ekran yerinden oynamaz', async () => {
    const onRetry = vi.fn();
    const screen = await render(<OfflineState size="full" onRetry={onRetry} testID="offline" />);
    const button = screen.getByRole('button');
    const box = () => [screen.getByTestId('offline').element().getBoundingClientRect().height, button.element().getBoundingClientRect().height];
    const before = box();
    await userEvent.click(button);
    await screen.update(<OfflineState size="full" onRetry={onRetry} retrying testID="offline" />);
    await expect.element(button).toHaveAccessibleName('Looking…');
    await expect.element(button).toHaveFocus();
    await userEvent.click(button, { force: true });
    expect(onRetry).toHaveBeenCalledOnce();
    expect(box()).toEqual(before);
  });

  it('deneme sonuçsuz bitince cümle yeniden söylenir', async () => {
    const screen = await render(<OfflineState onRetry={() => {}} retrying />);
    const said = () => [...screen.container.querySelectorAll('[role=status]')].map((region) => region.textContent).join('');
    await expect.poll(said).toBe('Looking…');
    await screen.update(<OfflineState onRetry={() => {}} retrying={false} />);
    await expect.poll(said).toBe('No internet right now.');
  });

  it('tam ekranda buton yazıdan kopmaz ve en kısa telefonda da ilk ekrandadır', async () => {
    const screen = await render(<OfflineState size="full" description="Your stamps are still here." onRetry={() => {}} />);
    const box = (selector: string) => screen.container.querySelector(selector)!.getBoundingClientRect();
    await page.viewport(320, 568);
    expect(box('.ds-button').bottom).toBeLessThanOrEqual(568);
    await page.viewport(1280, 800);
    const gap = parseFloat(getComputedStyle(screen.container.querySelector('.ds-state-screen__side')!).rowGap);
    // Yazı alttan gelerek yerine oturur.
    await expect.poll(() => box('.ds-button').top - box('.ds-state-screen__text').bottom).toBeCloseTo(gap, 0);
  });

  it('sorun internet değilse verilen ikonu taşır', async () => {
    const drawn = (container: Element) => container.querySelector('.ds-empty-state__place svg')!.innerHTML;
    const usual = await render(<OfflineState onRetry={() => {}} />);
    const net = drawn(usual.container);
    await usual.unmount();
    const other = await render(<OfflineState title="This game did not open." icon={GamepadIcon} onRetry={() => {}} />);
    expect(drawn(other.container)).not.toBe(net);
    await other.update(<OfflineState title="This game did not open." icon={WifiOffIcon} onRetry={() => {}} />);
    expect(drawn(other.container)).toBe(net);
  });

  it.skipIf(!drawsBench)('internet varken açılmayan sayfada mola çizimi, kendi cümlesi ve pasaportun zemini vardır; karakter yoktur', async () => {
    const { container, getByRole, getByText } = await render(<OfflineState reason="not-loaded" size="full" onRetry={() => {}} />);
    await expect.element(getByRole('region', { name: 'This page did not open.' })).toBeVisible();
    await expect.element(getByText('Your stamps are safe.')).toBeVisible();
    await expect.poll(() => container.querySelector('.ds-offline-state__drawing svg')).not.toBeNull();
    expect(container.querySelector('.ds-character-stage, .ds-empty-state__place')).toBeNull();
    expect(container.querySelector<HTMLElement>('.ds-surface')!.dataset.tone).toBe('record');
    await expectNoAxeProblems(container);
  });

  it('mola çizimi olmayan markada kesik çizgili yer ve ikon durur', async () => {
    network.hasBench = false;
    const copy = './OfflineState.tsx?ucuncu';
    const { OfflineState: Bare } = (await import(/* @vite-ignore */ copy)) as typeof import('./OfflineState.tsx');
    network.hasBench = true;
    const { container, getByRole } = await render(<Bare reason="not-loaded" size="full" onRetry={() => {}} />);
    expect(container.querySelector('.ds-offline-state__drawing')).toBeNull();
    expect(container.querySelector('.ds-empty-state__place svg')).not.toBeNull();
    await expect.element(getByRole('region', { name: 'This page did not open.' })).toBeVisible();
  });

  it('hazır açıklama yalnızca çocuğa yazılır, verilen söz onun yerine geçer', async () => {
    const texts = async (props: Partial<Parameters<typeof OfflineState>[0]>, audience: 'child' | 'adult' = 'child') => {
      const { container, unmount } = await render(<OfflineState reason="not-loaded" onRetry={() => {}} {...props} />, { audience });
      const found = { text: container.textContent, drawing: container.querySelector('.ds-offline-state__drawing') !== null };
      await unmount();
      return found;
    };
    for (const size of offlineStateSizes) {
      const adult = await texts({ size }, 'adult');
      expect(adult.text).toContain('This page did not open.');
      expect(adult.text).not.toContain('Your stamps are safe.');
      expect(adult.drawing).toBe(false);
    }
    const given = await texts({ title: 'The map did not open.', description: 'Your road is still here.' });
    expect(given.text).toContain('The map did not open.');
    expect(given.text).toContain('Your road is still here.');
    expect(given.text).not.toContain('Your stamps are safe.');
  });

  it('ekranın içinde menü yerinde kalır, buton onun üstündedir', async () => {
    await page.viewport(390, 700);
    const { container, getByRole } = await render(
      <SafeAreaScreen tone="record" footer={<NavigationBar items={[{ id: 'a', label: 'Today', icon: GamepadIcon }, { id: 'b', label: 'Passport', icon: WifiOffIcon }]} value="b" onChange={() => {}} />}>
        <OfflineState reason="not-loaded" size="full" onRetry={() => {}} />
      </SafeAreaScreen>,
    );
    const [bar, button] = [container.querySelector('.ds-navigation-bar')!, getByRole('button', { name: 'Try again' }).element()].map((node) => node.getBoundingClientRect());
    expect(Math.round(bar!.bottom)).toBe(700);
    expect(button!.bottom).toBeLessThanOrEqual(bar!.top);
    expect(document.documentElement.scrollHeight).toBeLessThanOrEqual(700);
  });

  it('haritalı karakter yalnızca çocuğun tam ekranında durur', async () => {
    for (const [audience, size, shown] of [['child', 'full', true], ['child', 'md', false], ['adult', 'full', false]] as const) {
      const screen = await render(<OfflineState size={size} onRetry={() => {}} />, { audience });
      expect(screen.container.querySelector('[data-pose="offline"]') !== null, `${audience} ${size}`).toBe(shown && hasCharacter);
      await screen.unmount();
    }
  });
});
