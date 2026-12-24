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

  it('sıfırda çubuk çizilmez, ince bir başlangıç çizgisi durur', async () => {
    const screen = await render(<ReportBars caption="Minutes" items={[...items, { id: 'speaking', label: 'Speaking', value: 0 }]} />, adult);
    expect(screen.getAllByTestId('bar', { includeHiddenElements: true })).toHaveLength(2);
    expect(screen.getAllByTestId('zero', { includeHiddenElements: true })).toHaveLength(1);
    expect(screen.getByTestId('zero', { includeHiddenElements: true })).toHaveStyle({ width: 2 });
  });

  it('küçük sayıda her iş bir pati izidir, büyük sayıda çubuk çizilir', async () => {
    const hidden = { includeHiddenElements: true };
    const tasks = [
      { id: 'reading', label: 'Reading', value: 5 },
      { id: 'writing', label: 'Writing', value: 0 },
    ];
    const screen = await render(<ReportBars caption="Tasks" marks="paw" items={tasks} />, adult);
    expect(screen.getAllByTestId('print', hidden)).toHaveLength(5);
    expect(screen.getByLabelText('Writing, 0')).toBeOnTheScreen();
    await screen.update(<ReportBars caption="Minutes" marks="paw" items={items} />);
    expect(screen.queryAllByTestId('print', hidden)).toHaveLength(0);
    expect(screen.getAllByTestId('bar', hidden)).toHaveLength(2);
  });

  it('boşken cümle, yüklenirken yer tutucu durur', async () => {
    const screen = await render(<ReportBars caption="Minutes" items={[]} />, adult);
    expect(screen.getByText('The bars start after the first lesson.')).toBeOnTheScreen();
    await screen.update(<ReportBars caption="Minutes" items={items} loading />);
    expect(screen.queryByLabelText('Reading, 1,240')).toBeNull();
    expect(screen.getByText('Minutes')).toBeOnTheScreen();
  });
});
