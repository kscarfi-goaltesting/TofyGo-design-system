import { render } from '../../test/render.tsx';
import { LessonProgress } from './LessonProgress.tsx';

describe('LessonProgress', () => {
  it('kaçıncı soruda olduğunu cümleyle söyler', async () => {
    const { getByRole } = await render(<LessonProgress value={6} total={10} />);
    expect(getByRole('progressbar', { name: 'Questions' })).toHaveAccessibilityValue({ min: 0, max: 10, now: 6, text: '6 of 10' });
  });

  it('geri gitmez, ders değişince baştan başlar', async () => {
    const { getByRole, update } = await render(<LessonProgress value={6} total={10} lessonId="a" />);
    await update(<LessonProgress value={4} total={10} lessonId="a" />);
    expect(getByRole('progressbar')).toHaveAccessibilityValue({ now: 6 });
    await update(<LessonProgress value={1} total={10} lessonId="b" />);
    expect(getByRole('progressbar')).toHaveAccessibilityValue({ now: 1 });
  });

  it('yanındaki sayı görünür ama ikinci kez okunmaz', async () => {
    const { getByText, queryByText } = await render(<LessonProgress value={6} total={10} />);
    expect(queryByText('6 / 10')).toBeNull();
    expect(getByText('6 / 10', { includeHiddenElements: true })).toBeTruthy();
  });
});
