import { hasCharacter } from '@ds/brand';
import { afterEach, describe, expect, it } from 'vitest';
import { page } from 'vitest/browser';
import { render } from '../../test/render.tsx';
import { Button, Celebration, DayDone, LoadingState, OfflineState } from '../index.ts';

const nothing = () => {};
const screens = {
  DayDone: <DayDone onClose={nothing} description="Istanbul is in your passport." />,
  OfflineState: <OfflineState size="full" onRetry={nothing} />,
  LoadingState: <LoadingState phase="long" action={<Button>Go back</Button>} />,
  'Celebration, görev': <Celebration kind="task" title="Task done!" stars={3} ink={2} onAction={nothing} />,
  'Celebration, şehir': <Celebration kind="city" city="london" title="We were here!" onAction={nothing} />,
};
const boxOf = (element: Element) => element.getBoundingClientRect();

describe('Tam ekran durumlar', () => {
  afterEach(() => page.viewport(390, 800));

  it.each(Object.entries(screens))('%s: yatay telefonda buton ilk ekrandadır, çizim cümlenin yanındadır', async (_, ui) => {
    const { container } = await render(ui, { motion: 'reduce' });
    for (const [width, height] of [[844, 390], [667, 375]] as const) {
      await page.viewport(width, height);
      const [side, button] = ['.ds-state-screen__side', '.ds-state-screen .ds-button'].map((part) => boxOf(container.querySelector(part)!));
      expect(button!.bottom, `${width} × ${height}`).toBeLessThanOrEqual(height);
      expect(document.scrollingElement!.scrollHeight, `${width} × ${height}`).toBeLessThanOrEqual(height);
      const art = container.querySelector('.ds-state-screen__art');
      // Maskotu ve damgası olmayan ekranda cümle tek başına durur.
      if (art) expect(boxOf(art).left).toBeGreaterThanOrEqual(side!.right);
      else expect(hasCharacter).toBe(false);
    }
  });

  it.each(Object.entries(screens))('%s: alçak pencerede ve küçük telefonda buton ilk ekrandadır, küçülen karakterdir', async (_, ui) => {
    const { container } = await render(ui, { motion: 'reduce' });
    for (const [width, height] of [[1366, 650], [1280, 600], [1024, 600], [375, 667], [360, 640], [320, 568]] as const) {
      await page.viewport(width, height);
      const button = boxOf(container.querySelector('.ds-state-screen .ds-button')!);
      expect(button.bottom, `${width} × ${height}`).toBeLessThanOrEqual(height);
      expect(document.scrollingElement!.scrollHeight, `${width} × ${height}`).toBeLessThanOrEqual(height);
      const stage = container.querySelector('.ds-character-stage');
      if (stage) expect(boxOf(stage).height, `${width} × ${height}`).toBeGreaterThan(95);
    }
  });

  it.each(Object.entries(screens))('%s: dik telefonda çizim üstte, buton en alttadır', async (_, ui) => {
    await page.viewport(390, 844);
    const { container } = await render(ui, { motion: 'reduce' });
    const [side, button] = ['.ds-state-screen__side', '.ds-state-screen .ds-button'].map((part) => boxOf(container.querySelector(part)!));
    const art = container.querySelector('.ds-state-screen__art');
    if (art) expect(boxOf(art).bottom).toBeLessThanOrEqual(side!.top);
    expect(button!.bottom).toBeLessThanOrEqual(844);
    expect(button!.bottom).toBeGreaterThan(844 * 0.9);
  });
});
