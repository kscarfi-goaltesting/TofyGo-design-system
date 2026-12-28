import { afterEach, describe, expect, it, vi } from 'vitest';
import { hasCharacter } from '@ds/brand';
import { offlineStateSizes } from '@ds/core';
import { GamepadIcon, WifiOffIcon } from '@ds/icons';
import { page, userEvent } from 'vitest/browser';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { OfflineState } from './OfflineState.tsx';

/** Karakterin çizimi ağdan gelir: test ne istendiğini yazar, ne zaman ineceğine de o karar verir. */
const network = vi.hoisted(() => {
  let open = () => {};
  const opened = new Promise<void>((resolve) => (open = resolve));
  return { asked: [] as string[], open, opened: opened as Promise<unknown> };
});
vi.mock('@ds/art', async (original) => {
  const art = await original<typeof import('@ds/art')>();
  const loadPose: typeof art.loadPose = (pose) => {
    network.asked.push(pose);
    return network.opened.then(() => art.loadPose(pose));
  };
  return { ...art, loadPose };
});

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

  it('haritalı karakter yalnızca çocuğun tam ekranında durur', async () => {
    for (const [audience, size, shown] of [['child', 'full', true], ['child', 'md', false], ['adult', 'full', false]] as const) {
      const screen = await render(<OfflineState size={size} onRetry={() => {}} />, { audience });
      expect(screen.container.querySelector('[data-pose="offline"]') !== null, `${audience} ${size}`).toBe(shown && hasCharacter);
      await screen.unmount();
    }
  });
});
