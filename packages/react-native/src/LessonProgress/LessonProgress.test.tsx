import { fireEvent, userEvent } from '@testing-library/react-native';
import { getTokens } from '@ds/tokens/native';
import type { TestInstance } from 'test-renderer';
import { render } from '../../test/render.tsx';
import { styleOf } from '../../test/style-of.ts';
import { Grid } from '../Grid/Grid.tsx';
import { Stack } from '../Stack/Stack.tsx';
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

  /** Dolan kısım: içinde tek bir amblem durur, onun ucunda. */
  const fillOf = (bar: TestInstance) => (bar.children[0] as TestInstance).children[0] as TestInstance;
  const walkerOf = (bar: TestInstance) => styleOf(fillOf(bar).children[0] as TestInstance);

  it('kaç soru biterse bitsin çubukta tek amblem vardır, dolan kısmın ucunda durur', async () => {
    const { getByRole, update } = await render(<LessonProgress value={6} total={10} lessonId="a" />);
    const { walker } = getTokens().progress;
    for (const [value, total, id] of [[6, 10, 'a'], [9, 12, 'b'], [1, 40, 'c']] as const) {
      await update(<LessonProgress value={value} total={total} lessonId={id} />);
      const fill = fillOf(getByRole('progressbar'));
      expect(fill.children).toHaveLength(1);
      expect(walkerOf(getByRole('progressbar'))).toMatchObject({ width: walker.size, right: walker.inset });
    }
  });

  it('uzun dersin ilk adımı da amblemi sığdırır, başlamamış ders boştur', async () => {
    const { getByRole, update } = await render(<LessonProgress value={1} total={40} lessonId="a" />);
    const track = getByRole('progressbar').children[0] as TestInstance;
    await fireEvent(track, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 200, height: 20 } } });
    const shown = () => 100 + parseFloat((styleOf(fillOf(getByRole('progressbar'))).transform as { translateX: string }[])[0]!.translateX);
    expect((shown() * 200) / 100).toBeCloseTo(getTokens().progress.height.lg);
    await update(<LessonProgress value={0} total={40} lessonId="b" />);
    expect(shown()).toBe(0);
  });

  it('amblem açılışta kıpırdamaz, çubuk ilerleyince bir kez basar', async () => {
    const { getByRole, update } = await render(<LessonProgress value={6} total={10} />);
    expect(walkerOf(getByRole('progressbar')).animationName).toBeUndefined();
    await update(<LessonProgress value={7} total={10} />);
    expect(walkerOf(getByRole('progressbar')).animationName).toHaveLength(1);
  });

  it('satırda kalan yeri alır, ızgarada gözünü, ortalanan dizide kabını doldurur; hiçbirinde kaybolmaz', async () => {
    const { getByTestId, getAllByRole } = await render(
      <>
        <Stack direction="horizontal">
          <LessonProgress value={6} total={10} testID="row" />
        </Stack>
        <Stack align="center">
          <LessonProgress value={6} total={10} testID="center" />
        </Stack>
        <Grid itemWidth="xs">
          <LessonProgress value={6} total={10} testID="cell" />
        </Grid>
      </>,
    );
    expect(getByTestId('row')).toHaveStyle({ flexGrow: 1, flexShrink: 0 });
    expect(getByTestId('center')).toHaveStyle({ alignSelf: 'stretch' });
    expect(getByTestId('cell')).toHaveStyle({ flex: 1 });
    for (const bar of getAllByRole('progressbar')) expect(bar.children[0]).toHaveStyle({ minWidth: 48 });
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
