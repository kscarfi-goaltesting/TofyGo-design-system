import { expect, it, vi } from 'vitest';
import { render } from '../../test/render.tsx';
import { WordCard } from './WordCard.tsx';

it('ölçüm', { timeout: 60_000 }, async () => {
  const rows: string[] = [];
  const frame = () => new Promise((done) => requestAnimationFrame(done));
  for (let turn = 0; turn < 40; turn++) {
    const { container, unmount } = await render(
      <div style={{ inlineSize: 342 }}>
        <WordCard text="hippopotamus" word="umbrella" size="lg" parts={['hip', 'po', 'pot', 'a', 'mus']} />
      </div>,
    );
    const running = () => container.getAnimations({ subtree: true }).filter((one) => one instanceof CSSAnimation && one.playState === 'running').length;
    const gap = () => {
      const [a, b] = [...container.querySelectorAll('.ds-word-face__part')].map((part) => part.getBoundingClientRect());
      return (b!.left - a!.right).toFixed(2);
    };
    await vi.waitFor(() => expect(running()).toBe(0), { interval: 1 + (turn % 7) });
    const now = gap();
    await frame();
    const next = gap();
    await frame();
    const second = gap();
    await new Promise((done) => setTimeout(done, 300));
    rows.push([now, next, second, gap()].join(' '));
    await unmount();
  }
  expect(rows).toHaveLength(40);
  throw new Error(`OLCUM ${rows.join(' | ')}`);
});
