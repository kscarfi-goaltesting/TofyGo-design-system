import { page, userEvent } from 'vitest/browser';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Grid } from '../Grid/Grid.tsx';
import { Stack } from '../Stack/Stack.tsx';
import { Text } from '../Text/Text.tsx';
import { LessonProgress } from './LessonProgress.tsx';

const box = (element: Element) => element.getBoundingClientRect();
/** İzlerin görünen kısmı: çizimin saydam payı değil, gövdenin ve parçaların kapladığı yer. */
const printsOf = (track: Element) =>
  [...track.querySelectorAll('.ds-lesson-progress__print')].map((print) => {
    const shapes = [...print.querySelectorAll('path, ellipse')].map(box);
    return { left: Math.min(...shapes.map(({ left }) => left)), right: Math.max(...shapes.map(({ right }) => right)), top: Math.min(...shapes.map(({ top }) => top)), bottom: Math.max(...shapes.map(({ bottom }) => bottom)) };
  });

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

  it('biten her soru bir amblem izi bırakır; on sorudan uzunsa çubuk çentiklere bölünür', async () => {
    const { container, update } = await render(<LessonProgress value={6} total={10} lessonId="a" />);
    const seen = (part: string) => container.querySelectorAll(`.ds-lesson-progress__${part}[data-visible]`).length;
    expect(container.querySelectorAll('.ds-lesson-progress__print')).toHaveLength(10);
    expect(seen('print')).toBe(6);
    await update(<LessonProgress value={6} total={12} lessonId="b" />);
    expect(container.querySelectorAll('.ds-lesson-progress__print')).toHaveLength(0);
    expect(container.querySelectorAll('.ds-lesson-progress__notch')).toHaveLength(11);
    expect(seen('notch')).toBe(5);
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

  it('on iz 320 px ekrana sığar: kesilmez, üst üste binmez, çubuğun ortasında durur', async () => {
    await page.viewport(320, 640);
    const { container } = await render(
      <div style={{ paddingInline: 24 }}>
        <LessonProgress value={10} total={10} onClose={() => {}} />
      </div>,
    );
    const track = box(container.querySelector('.ds-lesson-progress__track')!);
    const prints = printsOf(container);
    expect(prints).toHaveLength(10);
    for (const [index, print] of prints.entries()) {
      expect(print.left).toBeGreaterThanOrEqual(track.left - 0.5);
      expect(print.right).toBeLessThanOrEqual(track.right + 0.5);
      expect(print.top).toBeGreaterThanOrEqual(track.top);
      expect(print.bottom).toBeLessThanOrEqual(track.bottom);
      if (index) expect(print.left).toBeGreaterThanOrEqual(prints[index - 1]!.right);
    }
    const middle = prints.reduce((sum, { top, bottom }) => sum + (top + bottom) / 2, 0) / prints.length;
    expect(Math.abs(middle - (track.top + track.bottom) / 2)).toBeLessThan(0.5);
  });

  it('satırda, ızgarada ve ortalanan dizide de çubuk görünür; izler payına sığar, sayı yanındaki yazıya binmez', async () => {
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
    for (const track of tracks) {
      const prints = printsOf(track);
      for (const [index, print] of prints.entries()) if (index) expect(print.left).toBeGreaterThan(prints[index - 1]!.right);
      expect(prints[0]!.left).toBeGreaterThan(box(track).left);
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
