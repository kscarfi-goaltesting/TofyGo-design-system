import { useState } from 'react';
import { Dimensions, StyleSheet, Text, View } from 'react-native';
import { fireEvent, userEvent } from '@testing-library/react-native';
import type { TestInstance } from 'test-renderer';
import { getTokens } from '@ds/tokens/native';
import { render } from '../../test/render.tsx';
import { styleOf } from '../../test/style-of.ts';
import { RevealContext } from '../internal/screen.ts';
import { ReportBars, type ReportBarsProps } from './ReportBars.tsx';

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

describe('ReportBars, sayılan kareler', () => {
  const hidden = { includeHiddenElements: true };
  const tasks = [
    { id: 'reading', label: 'Reading', value: 7 },
    { id: 'writing', label: 'Writing', value: 0 },
  ];

  it('her iş küçük bir karedir: dolunun içi, boşun yalnızca kenarı renklidir', async () => {
    const screen = await render(<ReportBars caption="Tasks" marks="count" items={tasks} />, adult);
    const { count } = getTokens(adult).reportBars;
    expect(screen.getAllByTestId('print', hidden)).toHaveLength(7);
    const [prints] = screen.getAllByTestId('cell', hidden)[0]!.children as TestInstance[];
    const square = (index: number) => StyleSheet.flatten(((prints!.children[index] as TestInstance).children[0] as TestInstance).props.style);
    expect(square(0)).toMatchObject({ width: 20, height: 20, backgroundColor: count.full });
    // Beşinciden sonra aralık açılır: göz beşerli sayar.
    expect(styleOf(prints!.children[5] as TestInstance)).toMatchObject({ marginStart: count.five });
    const [none] = screen.getAllByTestId('cell', hidden)[1]!.children as TestInstance[];
    const empty = StyleSheet.flatten(((none!.children[0] as TestInstance).children[0] as TestInstance).props.style);
    expect(empty).toMatchObject({ borderColor: count.empty, backgroundColor: undefined });
    expect(screen.getByLabelText('Reading, 7')).toBeOnTheScreen();
  });

  it('dar kapta kareler birlikte küçülür, hepsi ve sayı tek satırda kalır', async () => {
    const screen = await render(<ReportBars caption="Tasks" marks="count" items={tasks} max={10} />, adult);
    await fireEvent(screen.getByText('7', hidden), 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 10, height: 24 } } });
    await fireEvent(screen.getAllByTestId('cell', hidden)[0]!, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 160, height: 24 } } });
    const side = StyleSheet.flatten((screen.getAllByTestId('print', hidden)[0]!.children[0] as TestInstance).props.style).width as number;
    // On kare, dokuz aralık, beşinciden sonraki açıklık, sayıya kadar boşluk ve sayı.
    expect(side * 10 + 9 * 4 + 8 + 12 + 10).toBeCloseTo(160);
  });
});

describe('ReportBars, basılan satırlar', () => {
  const user = userEvent.setup();
  const asked = [
    { id: 'context', label: 'Words in context', value: 5 },
    { id: 'main', label: 'Main idea', value: 3 },
  ];
  const Picking = ({ onChange, first = null, ...props }: Partial<ReportBarsProps> & { first?: string | null; onChange?: (id: string | null) => void }) => {
    const [selected, setSelected] = useState(first);
    return (
      <ReportBars
        caption="Children"
        items={asked}
        {...props}
        selected={selected}
        onSelectedChange={(id) => {
          onChange?.(id);
          setSelected(id);
        }}
      />
    );
  };

  it('her satır adını ve sayısını söyleyen bir butondur; seçili olan basılı okunur ve koyu çizilir', async () => {
    const onChange = jest.fn();
    const screen = await render(<Picking first="context" onChange={onChange} />, adult);
    const row = (name: string) => screen.getByRole('button', { name });
    expect(row('Words in context, 5')).toBeSelected();
    // Görünen yazı adıyla aynıdır: sesle basan kullanıcı satırı okuduğu gibi söyler.
    expect(row('Words in context, 5')).toHaveTextContent('Words in context 5');
    await user.press(row('Main idea, 3'));
    expect(row('Main idea, 3')).toBeSelected();
    expect(row('Words in context, 5')).not.toBeSelected();
    const { fill } = getTokens(adult).reportBars;
    expect(screen.getAllByTestId('bar', { includeHiddenElements: true }).map((bar) => styleOf(bar).backgroundColor)).toEqual([fill.rest, fill.first]);
    // Seçili satıra yeniden basmak seçimi boşaltmaz: yandaki kart boş kalmaz.
    await user.press(row('Main idea, 3'));
    expect(onChange.mock.calls).toEqual([['main']]);
    expect(StyleSheet.flatten(row('Main idea, 3').props.style).minHeight).toBeGreaterThanOrEqual(48);
  });

  it('`detail` seçili satırın altında açılır, yeniden basınca kapanır; aynı anda bir satır açıktır', async () => {
    const onChange = jest.fn();
    const screen = await render(<Picking onChange={onChange} detail={(id) => <Text>{`Names for ${id}`}</Text>} />, adult);
    const row = (name: string) => screen.getByRole('button', { name });
    expect(row('Main idea, 3')).toBeCollapsed();
    await user.press(row('Main idea, 3'));
    expect(row('Main idea, 3')).toBeExpanded();
    expect(screen.getByText('Names for main')).toBeOnTheScreen();
    await user.press(row('Words in context, 5'));
    expect(screen.queryByText('Names for main')).toBeNull();
    await user.press(row('Words in context, 5'));
    expect(screen.queryByText('Names for context')).toBeNull();
    expect(onChange.mock.calls).toEqual([['main'], ['context'], [null]]);
  });

  it('basılan satır parmağın altında kalır; yarım kalan dokunuşun yeri sonraki basışa geçmez', async () => {
    type Box = { measureInWindow: (done: (x: number, y: number) => void) => void };
    const measure = jest.spyOn(View.prototype as unknown as Box, 'measureInWindow').mockImplementation((done) => done(0, 420));
    const reveal = jest.fn();
    const screen = await render(
      <RevealContext value={reveal}>
        <Picking detail={(id) => <Text>{`Names for ${id}`}</Text>} />
      </RevealContext>,
      adult,
    );
    const row = (name: string) => screen.getByRole('button', { name });
    await user.press(row('Main idea, 3'));
    expect(reveal).toHaveBeenLastCalledWith(expect.anything(), 'hold', 420);
    reveal.mockClear();
    // Parmak satıra değip kaymıştır, ekran okuyucu sonra başka satıra basar.
    await fireEvent(row('Main idea, 3'), 'pressIn');
    await fireEvent(row('Words in context, 5'), 'press');
    expect(screen.getByText('Names for context')).toBeOnTheScreen();
    expect(reveal).not.toHaveBeenCalled();
    measure.mockRestore();
  });
});
