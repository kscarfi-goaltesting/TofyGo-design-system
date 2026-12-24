import { act, userEvent, within } from '@testing-library/react-native';
import type { MatchPairItem } from '@tofygo/core';
import { AccessibilityInfo } from 'react-native';
import { render } from '../../test/render.tsx';
import { MatchPair } from './MatchPair.tsx';

const left: MatchPairItem[] = (['key', 'tea'] as const).map((word) => ({ id: `${word}-1`, pairId: word, text: word, word }));
const right: MatchPairItem[] = ['tea', 'key'].map((word) => ({ id: `${word}-2`, pairId: word, text: word }));

describe('MatchPair', () => {
  let user: ReturnType<typeof userEvent.setup>;
  let say: jest.SpyInstance;
  beforeEach(() => {
    jest.useFakeTimers();
    user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
    say = jest.spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions').mockImplementation(() => {});
  });
  afterEach(() => {
    jest.useRealTimers();
    say.mockRestore();
  });

  it('dokun ve dokun: çiftler yeşil kalır, oyun biter', async () => {
    const onMatch = jest.fn();
    const onDone = jest.fn();
    const { getByLabelText, getByText, onSound } = await render(<MatchPair label="Match the words" left={left} right={right} onMatch={onMatch} onDone={onDone} />);
    const [l, r] = [within(getByLabelText('Left side')), within(getByLabelText('Right side'))];
    await user.press(l.getByRole('button', { name: 'key' }));
    expect(say).toHaveBeenLastCalledWith('Picked: key. Now pick its pair.', expect.anything());
    await user.press(r.getByRole('button', { name: 'key' }));
    expect(onMatch).toHaveBeenCalledWith('key');
    expect(onSound.mock.calls.map(([sound]) => sound)).toEqual(['select', 'match']);
    expect(l.getByRole('button', { name: /^key, / })).toBeDisabled();
    await user.press(r.getByRole('button', { name: 'tea' }));
    await user.press(l.getByRole('button', { name: 'tea' }));
    expect(onDone).toHaveBeenCalledWith(2);
    expect(getByText('You found all the pairs.')).toBeTruthy();
  });

  it('eşleşmeyen ikili sessizce kapanır', async () => {
    const { getByLabelText, getByText, onSound } = await render(<MatchPair label="Match the words" left={left} right={right} />);
    const [l, r] = [within(getByLabelText('Left side')), within(getByLabelText('Right side'))];
    await user.press(l.getByRole('button', { name: 'key' }));
    await user.press(r.getByRole('button', { name: 'tea' }));
    expect(l.queryByRole('button', { name: 'key' })).toBeNull();
    await act(() => jest.advanceTimersByTime(1500));
    expect(l.getByRole('button', { name: 'key' })).toBeTruthy();
    expect(getByText('Not a pair yet.')).toBeTruthy();
    expect(onSound.mock.calls).toEqual([['select']]);
  });

  it('kelimeler İngilizce okunur, sütun klavye ipucunu taşır', async () => {
    const pieces = [{ id: 'a', pairId: 'key', text: 'key' }];
    const { getAllByRole, getByLabelText } = await render(<MatchPair label="Match the words" left={pieces} right={[{ ...pieces[0]!, id: 'b' }]} />);
    for (const piece of getAllByRole('button')) expect(piece.props.accessibilityLanguage).toBe('en');
    expect(getByLabelText('Left side').props.accessibilityHint).toBe('Use arrow keys to move, Space to pick.');
  });
});
