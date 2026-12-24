import { StyleSheet } from 'react-native';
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

  it('biten her soru bir pati izi bırakır; on sorudan uzunsa çubuk çentiklere bölünür', async () => {
    const { getByTestId, update } = await render(<LessonProgress testID="bar" value={6} total={10} lessonId="a" />);
    // İlk parça dolan kısımdır, kalanı izler ya da çentiklerdir.
    const marks = () => (getByTestId('bar').children[0] as unknown as { children: { props: { style: unknown } }[] }).children.slice(1).map(({ props }) => StyleSheet.flatten(props.style as never) as { opacity: number });
    expect(marks()).toHaveLength(10);
    expect(marks().filter(({ opacity }) => opacity === 1)).toHaveLength(6);
    await update(<LessonProgress testID="bar" value={6} total={12} lessonId="b" />);
    expect(marks()).toHaveLength(11);
    expect(marks().filter(({ opacity }) => opacity === 1)).toHaveLength(5);
  });

  it('yanındaki sayı görünür ama ikinci kez okunmaz', async () => {
    const { getByText, queryByText } = await render(<LessonProgress value={6} total={10} />);
    expect(queryByText('6 / 10')).toBeNull();
    expect(getByText('6 / 10', { includeHiddenElements: true })).toBeTruthy();
  });
});
