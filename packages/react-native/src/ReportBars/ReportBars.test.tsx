import { Dimensions, StyleSheet } from 'react-native';
import { fireEvent } from '@testing-library/react-native';
import type { TestInstance } from 'test-renderer';
import { render } from '../../test/render.tsx';
import { ReportBars } from './ReportBars.tsx';

const adult = { audience: 'adult' } as const;
const items = [
  { id: 'reading', label: 'Reading', value: 1240 },
  { id: 'listening', label: 'Listening', value: 20, valueLabel: '20 min' },
];

describe('ReportBars', () => {
  it('her satır tek öğe olarak okunur: ad ve sayı', async () => {
    const screen = await render(<ReportBars caption="Minutes this week" items={items} />, adult);
    expect(screen.getByText('Minutes this week')).toBeOnTheScreen();
    expect(screen.getByLabelText('Reading, 1,240')).toHaveProp('accessible', true);
    expect(screen.getByLabelText('Listening, 20 min')).toHaveProp('accessible', true);
  });

  it('sayı ekranın diliyle yazılır', async () => {
    const screen = await render(<ReportBars caption="Bu haftanın dakikaları" items={items} />, { ...adult, locale: 'tr' });
    expect(screen.getByLabelText('Reading, 1.240')).toBeOnTheScreen();
  });

  it('sıfırda çubuk da çizgi de çizilmez, yalnızca 0 yazar; çubukların kenarı yoktur', async () => {
    const screen = await render(<ReportBars caption="Minutes" items={[...items, { id: 'speaking', label: 'Speaking', value: 0 }]} />, adult);
    const tracks = screen.getAllByTestId('cell', { includeHiddenElements: true }).map((cell) => cell.children[0] as TestInstance);
    expect(tracks.map((track) => track.children.length)).toEqual([1, 1, 0]);
    expect(screen.getByLabelText('Speaking, 0')).toBeOnTheScreen();
    for (const bar of screen.getAllByTestId('bar', { includeHiddenElements: true })) expect(StyleSheet.flatten(bar.props.style)).not.toHaveProperty('borderWidth');
  });

  it('küçük sayıda her iş bir amblem izidir, büyük sayıda çubuk çizilir', async () => {
    const hidden = { includeHiddenElements: true };
    const tasks = [
      { id: 'reading', label: 'Reading', value: 5 },
      { id: 'writing', label: 'Writing', value: 0 },
    ];
    const screen = await render(<ReportBars caption="Tasks" marks="emblem" items={tasks} />, adult);
    expect(screen.getAllByTestId('print', hidden)).toHaveLength(5);
    expect(screen.getByLabelText('Writing, 0')).toBeOnTheScreen();
    await screen.update(<ReportBars caption="Minutes" marks="emblem" items={items} />);
    expect(screen.queryAllByTestId('print', hidden)).toHaveLength(0);
    expect(screen.getAllByTestId('bar', hidden)).toHaveLength(2);
  });

  it('izlerde sayı son izin 12 px yanındadır; dar kapta izler küçülür, sayının yeri kalır', async () => {
    const hidden = { includeHiddenElements: true };
    const screen = await render(<ReportBars caption="Tasks" marks="emblem" max={10} items={[{ id: 'reading', label: 'Reading', value: 10 }]} />, adult);
    const size = () => (screen.getAllByTestId('print', hidden)[0]!.children[0] as TestInstance).props.width;
    const measure = async (width: number) => fireEvent(screen.getByTestId('cell', hidden), 'layout', { nativeEvent: { layout: { x: 0, y: 0, width, height: 24 } } });
    const [prints, number] = screen.getByTestId('cell', hidden).children as TestInstance[];
    expect(screen.getByTestId('cell', hidden)).toHaveStyle({ gap: 12 });
    for (const part of [prints!, number!]) expect(StyleSheet.flatten(part.props.style)).not.toHaveProperty('flex');
    await fireEvent(screen.getByText('10', hidden), 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 18, height: 24 } } });
    await measure(600);
    expect(size()).toBe(24);
    // On iz, aralarında dokuz kez 4 px, sonra 12 px ve sayı.
    await measure(272);
    expect(size() * 10 + 9 * 4 + 12 + 18).toBeCloseTo(272);
  });

  it.each([
    [1, 200],
    [2, 400],
  ])('yan yana dizilince ad kendi sütunundadır, kalan yer çubuğundur (yazı %s kat, ad %s px)', async (fontScale, width) => {
    jest.spyOn(Dimensions, 'get').mockReturnValue({ width: 1024, height: 768, scale: 2, fontScale });
    const screen = await render(<ReportBars caption="Minutes" items={items} />, adult);
    const hidden = { includeHiddenElements: true };
    expect(screen.getByText('Reading', hidden)).toHaveStyle({ width, maxWidth: '40%' });
    expect(screen.getAllByTestId('cell', hidden)[0]).toHaveStyle({ flex: 1 });
    jest.restoreAllMocks();
  });

  it('boşken cümle, yüklenirken yer tutucu durur', async () => {
    const screen = await render(<ReportBars caption="Minutes" items={[]} />, adult);
    expect(screen.getByText('The bars start after the first lesson.')).toBeOnTheScreen();
    await screen.update(<ReportBars caption="Minutes" items={items} loading />);
    expect(screen.queryByLabelText('Reading, 1,240')).toBeNull();
    expect(screen.getByText('Minutes')).toBeOnTheScreen();
  });
});
