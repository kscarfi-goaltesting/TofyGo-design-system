import { afterEach, describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { LoadingPaws } from './LoadingPaws.tsx';

const back = <Button>Go back</Button>;

describe('LoadingPaws', () => {
  afterEach(() => vi.useRealTimers());

  it('ilk saniye boştur, sonra parmaklar ve "Packing…" gelir', async () => {
    const screen = await render(<LoadingPaws testID="paws" />);
    expect(screen.getByTestId('paws').element().querySelector('.tg-spinner')).toBeNull();
    expect(screen.getByRole('status').element()).toHaveTextContent('');
    await expect.poll(() => screen.getByRole('status').element().textContent?.trim(), { timeout: 2500 }).toBe('Packing…');
    expect(screen.getByTestId('paws').element().querySelector('.tg-spinner')).not.toBeNull();
  });

  it('sekizinci saniyede ne yapılabileceğini yazar ve söyler', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    const screen = await render(<LoadingPaws action={back} />);
    vi.advanceTimersByTime(7900);
    await vi.waitFor(() => expect(screen.getByText('Still packing. You can wait or go back.', { exact: true }).element()).not.toBeVisible());
    expect(screen.getByRole('button').query()).toBeNull();
    vi.advanceTimersByTime(200);
    vi.useRealTimers();
    await expect.element(screen.getByRole('button', { name: 'Go back' })).toBeVisible();
    expect(screen.getByRole('status').element()).toHaveTextContent('Packing… Still packing. You can wait or go back.');
  });

  it('yardım gelince parmaklar yerinden oynamaz', async () => {
    const screen = await render(<LoadingPaws phase="loading" action={back} />);
    const top = () => screen.container.querySelector('.tg-spinner')!.getBoundingClientRect().top;
    const before = top();
    await screen.update(<LoadingPaws phase="long" action={back} />);
    expect(top()).toBe(before);
  });

  it('kendi yazılarını alır, iki boyda da erişilebilirlik sorunu yok', async () => {
    const screen = await render(
      <>
        <LoadingPaws phase="long" title="Drawing the map…" longMessage="You can play a word game." action={back} testID="full" />
        <LoadingPaws phase="loading" size="md" testID="card" />
      </>,
    );
    await expect.element(screen.getByText('You can play a word game.', { exact: true })).toBeVisible();
    const paws = (id: string) => screen.getByTestId(id).element().querySelector('.tg-spinner')!.getBoundingClientRect().width;
    expect(paws('full')).toBe(128);
    expect(paws('card')).toBe(48);
    await expectNoAxeProblems(screen.container);
  });
});
