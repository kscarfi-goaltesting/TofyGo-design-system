import { loadPose } from '@ds/art';
import { hasCharacter } from '@ds/brand';
import { enMessages } from '@ds/core';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { LoadingState } from './LoadingState.tsx';

vi.mock('@ds/art', async (original) => {
  const art = await original<typeof import('@ds/art')>();
  return { ...art, loadPose: vi.fn(art.loadPose) };
});

const { title, long } = enMessages.LoadingState;
const back = <Button>Go back</Button>;

describe('LoadingState', () => {
  afterEach(() => vi.useRealTimers());

  it('ilk saniye boştur, sonra parçalar ve başlık gelir', async () => {
    const screen = await render(<LoadingState testID="emblems" />);
    expect(screen.getByTestId('emblems').element().querySelector('.ds-spinner')).toBeNull();
    expect(screen.getByRole('status').element()).toHaveTextContent('');
    await expect.poll(() => screen.getByRole('status').element().textContent?.trim(), { timeout: 2500 }).toBe(title);
    expect(screen.getByTestId('emblems').element().querySelector('.ds-spinner')).not.toBeNull();
  });

  it('çizimi ekran daha boşken iner: karakter yazıdan sonra belirmez', async () => {
    vi.mocked(loadPose).mockClear();
    const screen = await render(<LoadingState testID="emblems" />);
    await expect.poll(() => vi.mocked(loadPose).mock.calls.flat()).toEqual(hasCharacter ? ['suitcase'] : []);
    expect(screen.getByTestId('emblems').element().querySelector('.ds-state-screen')).toBeNull();
  });

  it('sekizinci saniyede ne yapılabileceğini yazar ve söyler', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    const screen = await render(<LoadingState action={back} />);
    vi.advanceTimersByTime(7900);
    await vi.waitFor(() => expect(screen.getByText(long, { exact: true }).element()).not.toBeVisible());
    expect(screen.getByRole('button').query()).toBeNull();
    vi.advanceTimersByTime(200);
    vi.useRealTimers();
    await expect.element(screen.getByRole('button', { name: 'Go back' })).toBeVisible();
    expect(screen.getByRole('status').element()).toHaveTextContent(`${title} ${long}`);
  });

  it('yardım gelince parçalar yerinden oynamaz', async () => {
    const screen = await render(<LoadingState phase="loading" action={back} />);
    const top = () => screen.container.querySelector('.ds-spinner')!.getBoundingClientRect().top;
    const before = top();
    await screen.update(<LoadingState phase="long" action={back} />);
    expect(top()).toBe(before);
  });

  it('kendi yazılarını alır, iki boyda da erişilebilirlik sorunu yok', async () => {
    const screen = await render(
      <>
        <LoadingState phase="long" title="Drawing the map…" longMessage="You can play a word game." action={back} testID="full" />
        <LoadingState phase="loading" size="md" testID="card" />
      </>,
    );
    await expect.element(screen.getByText('You can play a word game.', { exact: true })).toBeVisible();
    const emblems = (id: string) => screen.getByTestId(id).element().querySelector('.ds-spinner')!.getBoundingClientRect().width;
    expect(emblems('full')).toBe(128);
    expect(emblems('card')).toBe(48);
    await expectNoAxeProblems(screen.container);
  });
});
