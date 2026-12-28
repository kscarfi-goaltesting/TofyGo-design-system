import { Dimensions, StyleSheet } from 'react-native';
import { enMessages, resetWarnings, type TimelineEntry } from '@ds/core';
import { InfoIcon } from '@ds/icons';
import { fireEvent } from '@testing-library/react-native';
import { render } from '../../test/render.tsx';
import { Timeline } from './Timeline.tsx';

// 24 Aralık 2026 perşembedir.
const at = (day: number, hour: number, minute = 0) => new Date(2026, 11, day, hour, minute);
const week: TimelineEntry[] = [
  { id: 'stamp', title: 'London stamp earned', description: 'Ten words, all said out loud.', at: at(24, 14, 40), tone: 'correct' },
  { id: 'listening', title: 'Listening in London', at: at(24, 9, 5), icon: InfoIcon },
  { id: 'voice', title: 'Speaking task is waiting', at: at(23, 18, 5), tone: 'not-yet' },
  { id: 'report', title: 'Weekly report sent', at: at(21, 18) },
];
const adult = { audience: 'adult' } as const;
/** Saat bu genişlikte başlığın altında mı? */
const under = async (size: 'sm' | 'md', width: number) => {
  const { getByLabelText, getByText } = await render(<Timeline label="This week" size={size} entries={week.slice(1, 2)} />, adult);
  await fireEvent(getByLabelText('This week'), 'layout', { nativeEvent: { layout: { x: 0, y: 0, width, height: 400 } } });
  return StyleSheet.flatten(getByText('09:05').props.style).flexBasis === '100%';
};

beforeEach(() => {
  jest.useFakeTimers({ now: at(24, 15), doNotFake: ['setTimeout', 'setImmediate', 'queueMicrotask', 'nextTick'] });
  resetWarnings();
});
afterEach(() => {
  jest.useRealTimers();
  jest.restoreAllMocks();
});

describe('Timeline', () => {
  it('her olay tek cümlede okunur: ton, ad, saat, açıklama', async () => {
    const { getByLabelText, getAllByRole, getByText } = await render(<Timeline label="This week" entries={week} />, adult);
    expect(getByLabelText('This week')).toBeOnTheScreen();
    const { correct, 'not-yet': notYet } = enMessages.Alert;
    expect(getAllByRole('listitem').map((row) => row.props['aria-label'] ?? row.props.accessibilityLabel)).toEqual([
      `${correct}: London stamp earned, 14:40, Ten words, all said out loud.`,
      'Listening in London, 09:05',
      `${notYet}: Speaking task is waiting, 18:05`,
      'Weekly report sent, 18:00',
    ]);
    for (const day of ['Today', 'Yesterday', 'Monday, Dec 21']) expect(getByText(day)).toBeOnTheScreen();
  });

  it('başka yılın günü tam tarihle yazılır, sırası bozuk olay kendi gününe katılır', async () => {
    const { getAllByText, getByText, getAllByRole } = await render(<Timeline label="This week" entries={[week[0]!, { id: 'old', title: 'First lesson', at: new Date(2025, 11, 31, 10) }, week[1]!]} />, adult);
    expect(getAllByText('Today')).toHaveLength(1);
    expect(getByText('December 31, 2025')).toBeOnTheScreen();
    expect(String(getAllByRole('listitem').at(-1)!.props['aria-label'])).toContain('First lesson');
  });

  it('yazıyla verilen zaman olduğu gibi durur, saatsiz gün yalnızca başlıktır, okunamayan zaman boş kalır', async () => {
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    const { getByText, getAllByRole, queryByText } = await render(
      <Timeline
        label="Plan"
        entries={[
          { id: 'words', title: 'The first stamp', at: 'Week 2' },
          { id: 'day', title: 'Class starts', at: '2026-12-23' },
          { id: 'broken', title: 'Unknown', at: new Date(NaN) },
        ]}
      />,
      adult,
    );
    expect(getByText('Week 2')).toBeOnTheScreen();
    expect(getByText('Yesterday')).toBeOnTheScreen();
    expect(queryByText(/Invalid|NaN/)).toBeNull();
    expect(getAllByRole('listitem').map((row) => row.props['aria-label'])).toEqual(['The first stamp, Week 2', 'Class starts', 'Unknown']);
    expect(warn).toHaveBeenCalledTimes(1);
  });

  it('olay yokken cümleyi yazar, liste sayılmaz', async () => {
    const { getByText, getByLabelText, update } = await render(<Timeline label="This week" entries={[]} />, adult);
    expect(getByText(enMessages.Timeline.empty)).toBeOnTheScreen();
    expect(getByLabelText('This week').props.role).toBeUndefined();
    await update(<Timeline label="This week" entries={[]} empty="The first lesson will show here." />);
    expect(getByText('The first lesson will show here.')).toBeOnTheScreen();
    await update(<Timeline label="This week" entries={week} />);
    expect(getByLabelText('This week').props.role).toBe('list');
  });

  it('dar kapta saat başlığın altındadır, geniş kapta ve küçük boyda yanında', async () => {
    jest.spyOn(Dimensions, 'get').mockReturnValue({ width: 700, height: 800, scale: 3, fontScale: 1 });
    expect([await under('md', 320), await under('sm', 320), await under('md', 600)]).toEqual([true, false, false]);
  });

  it('büyüyen yazıda geniş kabın eşiği de büyür', async () => {
    jest.spyOn(Dimensions, 'get').mockReturnValue({ width: 700, height: 800, scale: 3, fontScale: 2 });
    expect(await under('md', 600)).toBe(true);
  });

  it('kırmızı olay çocuk ekranında çizilirse geliştiriciye yazar', async () => {
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    await render(<Timeline label="This week" entries={[{ id: 'gone', title: 'Record deleted', at: at(20, 9), tone: 'danger' }]} />, { audience: 'child' });
    expect(warn).toHaveBeenCalledTimes(1);
  });

  it('açılışta duran olay oynamaz, yalnızca yeni gelen oynar', async () => {
    const { getAllByRole, update } = await render(<Timeline label="This week" entries={week} />, adult);
    const moving = () => getAllByRole('listitem').map((row) => JSON.stringify(row.props.jestInlineStyle).includes('animationName'));
    expect(moving()).toEqual([false, false, false, false]);
    await update(<Timeline label="This week" entries={[{ id: 'new', title: 'Reading in London', at: at(24, 14, 55) }, ...week]} />);
    expect(moving()).toEqual([true, false, false, false, false]);
  });
});
