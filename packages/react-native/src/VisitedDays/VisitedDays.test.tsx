import { Dimensions, StyleSheet } from 'react-native';
import { enMessages, stampOutline } from '@ds/core';
import { fireEvent } from '@testing-library/react-native';
import { render } from '../../test/render.tsx';
import { measureWord } from '../../test/room.ts';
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

  it.each([
    // En dar kapta uzun ad kendi yerini genişletir, öbürleri biraz daralır.
    [1, 220, 7],
    [1, 312, 7],
    // Yazı iki katına çıkınca yedisi sığmaz: dört gün, üç gün.
    [2, 312, 4],
    [2, 252, 4],
  ])('gün adına yer kalır: %s kat yazı, %s px kap, satırda %s gün', async (fontScale, width, inRow) => {
    jest.spyOn(Dimensions, 'get').mockReturnValue({ width: 360, height: 800, scale: 3, fontScale });
    const { container, getByLabelText, getAllByRole } = await render(<VisitedDays days={[today]} today={today} />);
    await fireEvent(getByLabelText('This week'), 'layout', { nativeEvent: { layout: { x: 0, y: 0, width, height: 80 } } });
    const names = Object.entries({ Mon: 28.8, Tue: 24, Wed: 29.9, Thu: 24.7, Fri: 17.8, Sat: 21.5, Sun: 25.2 });
    for (const [name, own] of names) await measureWord(container, name, own * fontScale);
    const days = getAllByRole('listitem').map((day) => (StyleSheet.flatten(day.props.style) as { width: number }).width);
    for (const [index, day] of days.entries()) expect(day).toBeGreaterThanOrEqual(names[index]![1] * fontScale);
    const { gap } = StyleSheet.flatten(getByLabelText('This week').props.style) as { gap: number };
    const taken = (count: number) => days.slice(0, count).reduce((sum, day) => sum + day, (count - 1) * gap);
    expect(taken(inRow)).toBeLessThanOrEqual(width);
    if (inRow < 7) expect(taken(inRow + 1)).toBeGreaterThan(width);
    // Alt satırdaki gün, üstündekiyle aynı sütunda durur.
    for (const [index, day] of days.entries()) if (index >= inRow) expect(day).toBe(days[index - inRow]);
    jest.restoreAllMocks();
  });

  it('kap daha açılmamışken eksi boylu damga çizilmez', async () => {
    const { getByLabelText, toJSON } = await render(<VisitedDays days={[today]} today="2026-12-24" />);
    for (const width of [0, 1, 28]) {
      await fireEvent(getByLabelText('This week'), 'layout', { nativeEvent: { layout: { x: 0, y: 0, width, height: 80 } } });
      expect(JSON.stringify(toJSON()).match(/"(width|height)":"?-/g)).toBeNull();
    }
  });

  it('gelinen gün dolu damgadır ve tik taşır, kesik çizgi yalnızca daha gelinmemiş bugündedir', async () => {
    const { getAllByRole, update } = await render(<VisitedDays days={['2026-12-21']} today={today} />);
    const drawn = () =>
      getAllByRole('listitem').map((day) => {
        const shapes = day.queryAll(({ type, props }) => type === 'RNSVGPath' && props.d === stampOutline);
        return `${shapes.length} ${shapes.some(({ props }) => props.strokeDasharray) ? 'kesik' : 'dolu'} ${day.queryAll(({ type }) => type === 'RNSVGPath').length - shapes.length}`;
      });
    const empty = '1 dolu 0';
    expect(drawn()).toEqual(['1 dolu 1', empty, '1 kesik 0', empty, empty, empty, empty]);
    // Yeni damga, boş yerin üstüne basılır: basılırken günün yeri boş kalmaz.
    await update(<VisitedDays days={['2026-12-21', today]} today={today} />);
    expect(drawn()[2]).toBe('2 kesik 1');
  });
});
