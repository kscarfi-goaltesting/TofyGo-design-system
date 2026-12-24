import { act, fireEvent } from '@testing-library/react-native';
import { resetWarnings } from '@tofygo/core';
import { render } from '../../test/render.tsx';
import { PawProgress } from './PawProgress.tsx';

const all = { reading: true, listening: true, speaking: true, writing: true };

describe('PawProgress', () => {
  afterEach(() => jest.useRealTimers());

  it('dört parmağı tek cümlede okur, adlar ayrıca okunmaz', async () => {
    const { getByRole, getByText } = await render(<PawProgress city="London" skills={{ writing: true, reading: true }} showLabels />);
    expect(getByRole('img', { name: 'London. Reading and writing done, listening and speaking next.' })).toBeOnTheScreen();
    expect(getByText('Reading')).toBeOnTheScreen();
  });

  it('yeni parmaklar sırayla kendi notasını çalar, ilk çizim sessizdir', async () => {
    jest.useFakeTimers();
    const { onSound, update } = await render(<PawProgress skills={{ reading: true }} />);
    await update(<PawProgress skills={all} />);
    await act(() => jest.advanceTimersByTimeAsync(1500));
    expect(onSound.mock.calls.flat()).toEqual(['paw-listening', 'paw-speaking', 'paw-writing']);
  });

  it('dokunuş dolumu bitirir, kalan notalar susar', async () => {
    jest.useFakeTimers();
    const { onSound, update, getByTestId, getByRole } = await render(<PawProgress skills={{}} testID="paw" />);
    await update(<PawProgress skills={all} testID="paw" />);
    await fireEvent(getByTestId('paw'), 'startShouldSetResponderCapture');
    await act(() => jest.advanceTimersByTimeAsync(1500));
    expect(onSound).not.toHaveBeenCalled();
    expect(getByRole('img', { name: 'Reading, listening, speaking and writing done.' })).toBeOnTheScreen();
  });

  it('dolu parmak boşalmaz; yeni şehirde pati baştan başlar', async () => {
    resetWarnings();
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    const { getByRole, update } = await render(<PawProgress skills={{ reading: true }} cityId="london" />);
    await update(<PawProgress skills={{}} cityId="london" />);
    expect(getByRole('img', { name: /^Reading done/ })).toBeOnTheScreen();
    await update(<PawProgress skills={{}} cityId="tokyo" />);
    expect(getByRole('img', { name: /^Reading, listening, speaking and writing next/ })).toBeOnTheScreen();
    warn.mockRestore();
  });
});
