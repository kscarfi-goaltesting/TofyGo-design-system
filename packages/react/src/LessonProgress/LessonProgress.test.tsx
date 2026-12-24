import { describe, expect, it } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { LessonProgress } from './LessonProgress.tsx';

describe('LessonProgress', () => {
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

  it('biten her soru bir pati izi bırakır; on sorudan uzunsa çubuk çentiklere bölünür', async () => {
    const { container, update } = await render(<LessonProgress value={6} total={10} lessonId="a" />);
    const seen = (part: string) => container.querySelectorAll(`.tg-lesson-progress__${part}[data-visible]`).length;
    expect(container.querySelectorAll('.tg-lesson-progress__print')).toHaveLength(10);
    expect(seen('print')).toBe(6);
    await update(<LessonProgress value={6} total={12} lessonId="b" />);
    expect(container.querySelectorAll('.tg-lesson-progress__print')).toHaveLength(0);
    expect(container.querySelectorAll('.tg-lesson-progress__notch')).toHaveLength(11);
    expect(seen('notch')).toBe(5);
  });

  it('sayı uzayınca çubuk kısalmaz', async () => {
    const { container, update } = await render(<LessonProgress value={9} total={10} />);
    const width = () => container.querySelector('.tg-lesson-progress__track')!.getBoundingClientRect().width;
    const before = width();
    await update(<LessonProgress value={10} total={10} />);
    expect(width()).toBe(before);
  });
});
