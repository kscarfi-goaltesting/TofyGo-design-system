import { Dimensions, StyleSheet } from 'react-native';
import { enMessages } from '@ds/core';
import { fireEvent } from '@testing-library/react-native';
import { render } from '../../test/render.tsx';
import { VisitedDays } from './VisitedDays.tsx';

// 23 Aralık 2026 çarşambadır.
const today = '2026-12-23';

describe('VisitedDays', () => {
  it('yedi günü okur, gelinmeyen günü adıyla bırakır', async () => {
    const { getByLabelText, getAllByRole } = await render(<VisitedDays days={['2026-12-21', today]} today={today} />);
    const { visited, todayVisited } = enMessages.VisitedDays;
    expect(getByLabelText('This week')).toBeOnTheScreen();
    expect(getAllByRole('listitem').map((day) => day.props['aria-label'] ?? day.props.accessibilityLabel)).toEqual([
      visited('Monday'),
      'Tuesday',
      todayVisited('Wednesday'),
      'Thursday',
      'Friday',
      'Saturday',
      'Sunday',
    ]);
    expect(visited('Monday')).not.toBe('Monday');
  });

  it('toplam günü yazar, zincir saymaz', async () => {
    const { getByText, update } = await render(<VisitedDays days={['2026-12-01', '2026-12-01', '2026-12-21']} today={today} />);
    expect(getByText('2 days on the road')).toBeOnTheScreen();
    await update(<VisitedDays days={[]} today={today} />);
    expect(getByText('Ready for day one.')).toBeOnTheScreen();
  });

  it.each([1, 2])('gün adına yer kalır: yazı %s kat büyüyünce günün yeri de büyür, sığmayan gün alta iner', async (fontScale) => {
    jest.spyOn(Dimensions, 'get').mockReturnValue({ width: 360, height: 800, scale: 3, fontScale });
    const { getByLabelText, getAllByRole } = await render(<VisitedDays days={[today]} today={today} />);
    await fireEvent(getByLabelText('This week'), 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 312, height: 80 } } });
    // En uzun kısa ad ("Wed") 15 px yazıda 28 px ister.
    for (const day of getAllByRole('listitem')) expect(StyleSheet.flatten(day.props.style).width).toBeGreaterThanOrEqual(28 * fontScale);
    jest.restoreAllMocks();
  });
});
