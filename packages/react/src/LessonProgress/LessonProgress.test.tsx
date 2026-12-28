import { page, userEvent } from 'vitest/browser';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Grid } from '../Grid/Grid.tsx';
import { Stack } from '../Stack/Stack.tsx';
import { Text } from '../Text/Text.tsx';
import { LessonProgress } from './LessonProgress.tsx';

const box = (element: Element) => element.getBoundingClientRect();
/** Amblemin görünen kısmı: çizimin saydam payı değil, gövdenin ve parçaların kapladığı yer. */
const walkerOf = (track: Element) => {
  const shapes = [...track.querySelectorAll('.ds-lesson-progress__walker :is(path, ellipse)')].map(box);
  return { left: Math.min(...shapes.map(({ left }) => left)), right: Math.max(...shapes.map(({ right }) => right)), top: Math.min(...shapes.map(({ top }) => top)), bottom: Math.max(...shapes.map(({ bottom }) => bottom)) };
};

describe('LessonProgress', () => {
  afterEach(() => page.viewport(414, 896));

  it('kaçıncı soruda olduğunu cümleyle söyler', async () => {
    const { container, getByRole } = await render(<LessonProgress value={6} total={10} />);
    const bar = getByRole('progressbar');
    await expect.element(bar).toHaveAttribute('aria-valuenow', '6');
    await expect.element(bar).toHaveAttribute('aria-valuetext', '6 of 10');
    await expectNoAxeProblems(container);
  });

  it('geri gitmez, ders değişince baştan başlar', async () => {
    const { getByRole, update } = await render(<LessonProgress value={6} total={10} lessonId="a" />);
    await update(<LessonProgress value={4} total={10} lessonId="a" />);
    await expect.element(getByRole('progressbar')).toHaveAttribute('aria-valuenow', '6');
    await update(<LessonProgress value={1} total={10} lessonId="b" />);
    await expect.element(getByRole('progressbar')).toHaveAttribute('aria-valuenow', '1');
  });

  it('kaç soru biterse bitsin çubukta tek amblem vardır; açılışta durur, çubuk ilerleyince bir kez basar', async () => {
    const { container, update } = await render(<LessonProgress value={6} total={10} />);
    const walkers = () => container.querySelectorAll<HTMLElement>('.ds-lesson-progress__walker');
    expect(walkers()).toHaveLength(1);
    expect(walkers()[0]!.getAnimations()).toEqual([]);
    await update(<LessonProgress value={7} total={10} />);
    expect(walkers()).toHaveLength(1);
    expect(walkers()[0]!.getAnimations()).toHaveLength(1);
  });

  it('kapatma butonu yalnızca kapatılacak ekranda çıkar; 48 px kalır, çarpısı içeriğin kenarındadır', async () => {
    await page.viewport(320, 640);
    const onClose = vi.fn();
    const { container, getByRole, update } = await render(
      <div style={{ paddingInline: 24 }}>
        <LessonProgress value={6} total={10} onClose={onClose} />
      </div>,
    );
    const button = getByRole('button', { name: 'Close' });
    await userEvent.click(button);
    expect(onClose).toHaveBeenCalledOnce();
    const box = button.element().getBoundingClientRect();
    expect([box.width, box.height]).toEqual([48, 48]);
    // Çarpının sol ucu ile içeriğin sol kenarı arasında en çok 1 px vardır; buton ekrandan taşmaz.
    expect(Math.abs(button.element().querySelector('svg path')!.getBoundingClientRect().left - 24)).toBeLessThan(1);
    expect(box.left).toBeGreaterThanOrEqual(0);
    expect(document.documentElement.scrollWidth).toBeLessThanOrEqual(innerWidth);
    await expectNoAxeProblems(container);
    await update(<LessonProgress value={6} total={10} />);
    expect(getByRole('button').elements()).toHaveLength(0);
  });

  it('amblem her adımda çubuğun içindedir: ucunda durur, ilk adımda ve uzun derste kesilmez', async () => {
    await page.viewport(320, 640);
    const { container, update } = await render(<div />);
    for (const [value, total] of [[1, 10], [6, 10], [10, 10], [1, 40]] as const) {
      await update(
        <div style={{ paddingInline: 24 }}>
          <LessonProgress value={value} total={total} lessonId={`${value}/${total}`} onClose={() => {}} />
        </div>,
      );
      const track = container.querySelector('.ds-lesson-progress__track')!;
      for (const motion of track.getAnimations({ subtree: true })) motion.finish();
      const [frame, fill, walker] = [box(track), box(container.querySelector('.ds-lesson-progress__fill')!), walkerOf(track)];
      const inside = { left: walker.left >= frame.left - 0.5, right: walker.right <= fill.right + 0.5, top: walker.top >= frame.top, bottom: walker.bottom <= frame.bottom };
      expect({ value, total, ...inside }).toEqual({ value, total, left: true, right: true, top: true, bottom: true });
      expect(fill.right - walker.right).toBeLessThan(6);
      expect(Math.abs((walker.top + walker.bottom) / 2 - (frame.top + frame.bottom) / 2)).toBeLessThan(1.5);
    }
  });

  it('satırda, ızgarada ve ortalanan dizide de çubuk görünür; sayı yanındaki yazıya binmez', async () => {
    await page.viewport(390, 844);
    const bar = <LessonProgress value={9} total={10} />;
    const { container } = await render(
      <div style={{ width: 342 }}>
        <Stack direction="horizontal">
          {bar}
          <Text>Ada</Text>
        </Stack>
        <Stack direction="horizontal">
          {bar}
          <Text>A long sentence stands next to this bar.</Text>
        </Stack>
        <Stack align="center">{bar}</Stack>
        <Grid itemWidth="xs">
          {bar}
          {bar}
        </Grid>
      </div>,
    );
    const roots = [...container.querySelectorAll('.ds-lesson-progress')];
    const tracks = roots.map((root) => root.querySelector('.ds-lesson-progress__track')!);
    const [beside, squeezed, centered, ...cells] = tracks.map((track) => Math.round(box(track).width));
    expect(beside).toBeGreaterThan(180);
    // Yer darsa yazı da çubuk da daralır; biri öbürünü yok etmez.
    expect(squeezed).toBeGreaterThan(100);
    expect(centered).toBeGreaterThan(260);
    for (const cell of cells) expect(cell).toBeGreaterThan(80);
    for (const root of roots) {
      const next = root.nextElementSibling;
      if (next && box(next).top < box(root).bottom) expect(box(root.querySelector('.ds-lesson-progress__count')!).right).toBeLessThanOrEqual(box(next).left);
    }
  });

  it('sayı uzayınca çubuk kısalmaz', async () => {
    const { container, update } = await render(<LessonProgress value={9} total={10} />);
    const width = () => container.querySelector('.ds-lesson-progress__track')!.getBoundingClientRect().width;
    const before = width();
    await update(<LessonProgress value={10} total={10} />);
    expect(width()).toBe(before);
  });
});
