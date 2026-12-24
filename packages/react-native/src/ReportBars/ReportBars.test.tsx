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

  it('boşken cümle, yüklenirken yer tutucu durur', async () => {
    const screen = await render(<ReportBars caption="Minutes" items={[]} />, adult);
    expect(screen.getByText('The bars start after the first lesson.')).toBeOnTheScreen();
    await screen.update(<ReportBars caption="Minutes" items={items} loading />);
    expect(screen.queryByLabelText('Reading, 1,240')).toBeNull();
    expect(screen.getByText('Minutes')).toBeOnTheScreen();
  });
});
