import { fireEvent } from '@testing-library/react-native';
import { Dimensions, StyleSheet } from 'react-native';
import type { TestInstance } from 'test-renderer';
import { render } from '../../test/render.tsx';
import { styleOf } from '../../test/style-of.ts';
import { Stack } from '../Stack/Stack.tsx';
import { Stepper } from './Stepper.tsx';

const steps = [
  { id: 'class', label: 'Name your class' },
  { id: 'children', label: 'Add the children', description: 'Two letters are enough' },
  { id: 'letter', label: 'Print the letter' },
];
const layout = (width: number) => ({ nativeEvent: { layout: { width, height: 80, x: 0, y: 0 } } });

describe('Stepper', () => {
  it('her adım sırası, adı ve hâliyle okunur', async () => {
    const { getByLabelText } = await render(<Stepper label="Set up" steps={steps} current="children" />);
    expect(getByLabelText('Set up')).toBeTruthy();
    expect(getByLabelText('Step 1 of 3, Name your class, Done')).toBeTruthy();
    expect(getByLabelText('Step 2 of 3, Add the children, Two letters are enough, You are here')).toBeTruthy();
    expect(getByLabelText('Step 3 of 3, Print the letter, Later')).toBeTruthy();
  });

  it('büyük yazıda daire yuvarlak kalır', async () => {
    jest.spyOn(Dimensions, 'get').mockReturnValue({ width: 360, height: 780, scale: 3, fontScale: 2 });
    const { getByText } = await render(<Stepper label="Set up" steps={steps} current="children" />);
    const { minWidth, minHeight } = StyleSheet.flatten(getByText('2', { includeHiddenElements: true }).parent!.props.style) as Record<string, number>;
    expect(minWidth).toBe(minHeight);
    expect(minWidth).toBeGreaterThan(32);
    jest.restoreAllMocks();
  });

  it('biten adımın dolgusu dairenin kenarını da örter: çevresinde başka renkte halka kalmaz', async () => {
    const { getByText } = await render(<Stepper label="Set up" steps={steps} current="children" />);
    const circle = getByText('1', { includeHiddenElements: true }).parent!;
    const { borderWidth } = StyleSheet.flatten(circle.props.style) as { borderWidth: number };
    const [layer] = circle.queryAll((node) => styleOf(node).position === 'absolute' && styleOf(node).borderWidth !== undefined);
    const { top, left, right, bottom, opacity } = styleOf(layer!);
    expect({ top, left, right, bottom, opacity }).toEqual({ top: -borderWidth, left: -borderWidth, right: -borderWidth, bottom: -borderWidth, opacity: 1 });
  });

  it('dar kapta yalnızca bulunulan adımın adı yazar, geniş kapta hepsi', async () => {
    const hidden = { includeHiddenElements: true };
    const { getByTestId, queryByText } = await render(<Stepper label="Set up" steps={steps} current="children" testID="steps" />);
    await fireEvent(getByTestId('steps'), 'layout', layout(358));
    expect(queryByText('Add the children', hidden)).toBeTruthy();
    expect(queryByText('Print the letter', hidden)).toBeNull();
    await fireEvent(getByTestId('steps'), 'layout', layout(900));
    expect(queryByText('Print the letter', hidden)).toBeTruthy();
  });

  it('hepsi bitince son adımda "Done" yazar', async () => {
    const hidden = { includeHiddenElements: true };
    const { getByTestId, getByText, getByLabelText } = await render(<Stepper label="Set up" steps={steps} current="letter" done testID="steps" />);
    await fireEvent(getByTestId('steps'), 'layout', layout(358));
    expect(getByText('Done', hidden)).toBeTruthy();
    expect(getByLabelText('Step 3 of 3, Print the letter, Done')).toBeTruthy();
  });

  it('yan yana dizide kalan yeri alır: çizgileri olan bir yoldur, bir nokta kadar daralmaz', async () => {
    const { getByTestId } = await render(
      <Stack direction="horizontal">
        <Stepper label="Set up" steps={steps} current="children" testID="steps" />
      </Stack>,
    );
    expect(styleOf(getByTestId('steps')).flexGrow).toBe(1);
  });

  it('dikeyde her adımın adı ve açıklaması dar kapta da yazar', async () => {
    const { getByText, getByLabelText } = await render(<Stepper label="Set up" steps={steps} current="children" orientation="vertical" />);
    await fireEvent(getByLabelText('Set up'), 'layout', layout(280));
    for (const text of ['Name your class', 'Add the children', 'Two letters are enough', 'Print the letter']) expect(getByText(text, { includeHiddenElements: true })).toBeOnTheScreen();
  });

  it('dikeyde çizginin dolgusu adımın boyunu büyütmez: yüzdeyle değil kenarlarıyla yerleşir', async () => {
    const { getAllByRole } = await render(<Stepper label="Set up" steps={steps} current="children" orientation="vertical" />);
    const inner = (node: TestInstance): TestInstance[] => [node, ...node.children.flatMap((child) => (typeof child === 'string' ? [] : inner(child)))];
    const styles = getAllByRole('listitem').flatMap(inner).map((node) => styleOf(node));
    expect(styles.filter(({ height }) => typeof height === 'string')).toEqual([]);
    expect(styles.filter(({ position, top, bottom, transform }) => transform && position === 'absolute' && top === 0 && bottom === 0)).not.toHaveLength(0);
  });
});
