import { AccessibilityInfo } from 'react-native';
import { act } from '@testing-library/react-native';
import { render } from '../../test/render.tsx';
import { styleOf } from '../../test/style-of.ts';
import { InkCounter } from './InkCounter.tsx';

describe('InkCounter', () => {
  afterEach(() => jest.useRealTimers());

  it('sayıyı neyin sayısı olduğuyla okur', async () => {
    const { getByLabelText, getByText } = await render(<InkCounter value={1240} />);
    expect(getByLabelText('1,240 ink drops')).toBeOnTheScreen();
    expect(getByText('1,240')).toBeOnTheScreen();
  });

  it('eski sayı yenisi gelirken söner: sayaç hiç boş kalmaz, eskisi yer tutmaz', async () => {
    const { container, queryByText, update } = await render(<InkCounter value={10} />);
    const leaving = () => container.queryAll((node) => styleOf(node).position === 'absolute');
    expect(leaving()).toHaveLength(0);
    await update(<InkCounter value={12} />);
    expect(queryByText('12')).toBeOnTheScreen();
    expect(queryByText('10')).toBeNull();
    expect(queryByText('10', { includeHiddenElements: true })).toBeOnTheScreen();
    expect(styleOf(leaving()[0]!)).toMatchObject({ opacity: 0, animationName: [{ from: { opacity: 1 }, to: { opacity: 0 } }] });
    await update(<InkCounter value={15} />);
    expect(queryByText('10', { includeHiddenElements: true })).toBeNull();
  });

  it('art arda gelen artışı bir kez duyurur, azalmaz', async () => {
    const say = jest.spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions').mockClear();
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    jest.useFakeTimers();
    const { getByLabelText, play, update } = await render(<InkCounter value={10} />);
    await update(<InkCounter value={12} />);
    await update(<InkCounter value={15} />);
    await act(() => jest.advanceTimersByTimeAsync(1000));
    expect(say.mock.calls.map(([text]) => text)).toEqual(['5 more ink drops. 15 in all.']);
    expect(play).toHaveBeenCalledTimes(2);
    await update(<InkCounter value={3} />);
    expect(getByLabelText('15 ink drops')).toBeOnTheScreen();
    warn.mockRestore();
  });
});
