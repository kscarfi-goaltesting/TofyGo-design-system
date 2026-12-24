import { userEvent } from '@testing-library/react-native';
import { getTokens } from '@tofygo/tokens/native';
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
    const { getByRole, update } = await render(<LessonProgress value={6} total={10} lessonId="a" />);
    // İlk parça dolan kısımdır, kalanı izler ya da çentiklerdir.
    const marks = () => (getByRole('progressbar').children[0] as unknown as { children: { props: { style: unknown } }[] }).children.slice(1).map(({ props }) => StyleSheet.flatten(props.style as never) as { opacity: number });
    expect(marks()).toHaveLength(10);
    expect(marks().filter(({ opacity }) => opacity === 1)).toHaveLength(6);
    await update(<LessonProgress value={6} total={12} lessonId="b" />);
    expect(marks()).toHaveLength(11);
    expect(marks().filter(({ opacity }) => opacity === 1)).toHaveLength(5);
  });

  it('iz her sorunun payının ortasına basar: ilk ve son iz uçta kesilmez', async () => {
    const { getByRole } = await render(<LessonProgress value={10} total={10} />);
    const prints = (getByRole('progressbar').children[0] as unknown as { children: { props: { style: unknown } }[] }).children.slice(1).map(({ props }) => StyleSheet.flatten(props.style as never) as { left: string; width: number; marginLeft: number });
    expect(prints.map(({ left }) => Math.round(parseFloat(left)))).toEqual([5, 15, 25, 35, 45, 55, 65, 75, 85, 95]);
    const { size } = getTokens().progress.print;
    for (const { width, marginLeft } of prints) expect([width, marginLeft]).toEqual([size, -size / 2]);
  });

  it('kapatma butonu yalnızca kapatılacak ekranda çıkar; çubuğun dışındadır, okuyucu ikisini de bulur', async () => {
    const onClose = jest.fn();
    const { getByRole, queryByRole, update } = await render(<LessonProgress value={6} total={10} onClose={onClose} />);
    await userEvent.setup().press(getByRole('button', { name: 'Close' }));
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(getByRole('progressbar', { name: 'Questions' })).toHaveAccessibilityValue({ now: 6 });
    await update(<LessonProgress value={6} total={10} />);
    expect(queryByRole('button')).toBeNull();
  });

  it('yanındaki sayı görünür ama ikinci kez okunmaz', async () => {
    const { getByText, queryByText } = await render(<LessonProgress value={6} total={10} />);
    expect(queryByText('6 / 10')).toBeNull();
    expect(getByText('6 / 10', { includeHiddenElements: true })).toBeTruthy();
  });
});
