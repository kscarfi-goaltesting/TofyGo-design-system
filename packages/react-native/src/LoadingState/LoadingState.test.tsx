import { enMessages } from '@ds/core';
import { act } from '@testing-library/react-native';
import { AccessibilityInfo } from 'react-native';
import { render } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { LoadingState } from './LoadingState.tsx';

const { title, long } = enMessages.LoadingState;
const back = <Button>Go back</Button>;

describe('LoadingState', () => {
  afterEach(() => jest.useRealTimers());

  it('ilk saniye boştur, sonra başlık, sekizinci saniyede yardım gelir; ikisi de söylenir', async () => {
    jest.useFakeTimers();
    const say = jest.spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions').mockImplementation(() => {});
    say.mockClear();
    const screen = await render(<LoadingState action={back} />);
    expect(screen.queryByText(title)).toBeNull();
    await act(() => jest.advanceTimersByTime(1000));
    expect(screen.getByRole('heading', { name: title })).toBeOnTheScreen();
    expect(screen.queryByRole('button', { name: 'Go back' })).toBeNull();
    await act(() => jest.advanceTimersByTime(7000));
    expect(screen.getByText(long)).toBeOnTheScreen();
    expect(screen.getByRole('button', { name: 'Go back' })).toBeOnTheScreen();
    expect(say.mock.calls.map(([text]) => text)).toEqual([title, long]);
    say.mockRestore();
  });

  it('yardımın yeri baştan ayrılır ama görünene kadar okunmaz', async () => {
    const screen = await render(<LoadingState phase="loading" longMessage="You can play a word game." />);
    expect(screen.queryByText('You can play a word game.')).toBeNull();
    expect(screen.getByText('You can play a word game.', { includeHiddenElements: true })).toBeTruthy();
  });
});
