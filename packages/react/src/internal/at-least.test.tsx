import { page } from 'vitest/browser';
import { afterEach, describe, expect, it } from 'vitest';
import { render } from '../../test/render.tsx';
import { useAtLeast } from './at-least.ts';

const Told = () => <p>{[useAtLeast('md'), useAtLeast('md', 'height')].join(' ')}</p>;

describe('useAtLeast', () => {
  afterEach(() => page.viewport(390, 800));

  it('en ve boy ayrı sorulur; ekran dönünce yanıt da döner', async () => {
    await page.viewport(390, 844);
    const { container } = await render(<Told />);
    const told = () => container.querySelector('p')!.textContent;
    expect(told()).toBe('false true');
    await page.viewport(844, 390);
    await expect.poll(told).toBe('true false');
    await page.viewport(390, 600);
    await expect.poll(told).toBe('false true');
    await page.viewport(390, 599);
    await expect.poll(told).toBe('false false');
  });
});
