import { AccessibilityInfo } from 'react-native';
import { act } from '@testing-library/react-native';
import { render } from '../../test/render.tsx';
import { InkCounter } from './InkCounter.tsx';

describe('InkCounter', () => {
  afterEach(() => jest.useRealTimers());

  it('sayıyı neyin sayısı olduğuyla okur', async () => {
    const { getByLabelText, getByText } = await render(<InkCounter value={1240} />);
    expect(getByLabelText('1,240 ink drops')).toBeOnTheScreen();
    expect(getByText('1,240')).toBeOnTheScreen();
  });

  it('art arda gelen artışı bir kez duyurur, azalmaz', async () => {
    const say = jest.spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions').mockClear();
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    jest.useFakeTimers();
    const { getByLabelText, onSound, update } = await render(<InkCounter value={10} />);
    await update(<InkCounter value={12} />);
    await update(<InkCounter value={15} />);
    await act(() => jest.advanceTimersByTimeAsync(1000));
    expect(say.mock.calls.map(([text]) => text)).toEqual(['5 more ink drops. 15 in all.']);
    expect(onSound).toHaveBeenCalledTimes(2);
    await update(<InkCounter value={3} />);
    expect(getByLabelText('15 ink drops')).toBeOnTheScreen();
    warn.mockRestore();
  });
});
