import { act } from '@testing-library/react-native';
import { AccessibilityInfo } from 'react-native';
import { render } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { LoadingPaws } from './LoadingPaws.tsx';

const help = 'Still packing. You can wait or go back.';
const back = <Button>Go back</Button>;

describe('LoadingPaws', () => {
  afterEach(() => jest.useRealTimers());

  it('ilk saniye boştur, sonra "Packing…", sekizinci saniyede yardım gelir; ikisi de söylenir', async () => {
    jest.useFakeTimers();
    const say = jest.spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions').mockImplementation(() => {});
    say.mockClear();
    const screen = await render(<LoadingPaws action={back} />);
    expect(screen.queryByText('Packing…')).toBeNull();
    await act(() => jest.advanceTimersByTime(1000));
    expect(screen.getByRole('heading', { name: 'Packing…' })).toBeOnTheScreen();
    expect(screen.queryByRole('button', { name: 'Go back' })).toBeNull();
    await act(() => jest.advanceTimersByTime(7000));
    expect(screen.getByText(help)).toBeOnTheScreen();
    expect(screen.getByRole('button', { name: 'Go back' })).toBeOnTheScreen();
    expect(say.mock.calls.map(([text]) => text)).toEqual(['Packing…', help]);
    say.mockRestore();
  });

  it('yardımın yeri baştan ayrılır ama görünene kadar okunmaz', async () => {
    const screen = await render(<LoadingPaws phase="loading" longMessage="You can play a word game." />);
    expect(screen.queryByText('You can play a word game.')).toBeNull();
    expect(screen.getByText('You can play a word game.', { includeHiddenElements: true })).toBeTruthy();
  });
});
