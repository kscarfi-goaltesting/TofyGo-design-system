import { render } from '../../test/render.tsx';
import { VisitedDays } from './VisitedDays.tsx';

// 23 Aralık 2026 çarşambadır.
const today = '2026-12-23';

describe('VisitedDays', () => {
  it('yedi günü okur, gelinmeyen günü adıyla bırakır', async () => {
    const { getByLabelText, getAllByRole } = await render(<VisitedDays days={['2026-12-21', today]} today={today} />);
    expect(getByLabelText('This week')).toBeOnTheScreen();
    expect(getAllByRole('listitem').map((day) => day.props['aria-label'] ?? day.props.accessibilityLabel)).toEqual([
      'Monday, paw print',
      'Tuesday',
      'Wednesday, today, paw print',
      'Thursday',
      'Friday',
      'Saturday',
      'Sunday',
    ]);
  });

  it('toplam günü yazar, zincir saymaz', async () => {
    const { getByText, update } = await render(<VisitedDays days={['2026-12-01', '2026-12-01', '2026-12-21']} today={today} />);
    expect(getByText('2 days on the road')).toBeOnTheScreen();
    await update(<VisitedDays days={[]} today={today} />);
    expect(getByText('Ready for day one.')).toBeOnTheScreen();
  });
});
