import { act, fireEvent } from '@testing-library/react-native';
import { resetWarnings } from '@tofygo/core';
import { getTokens } from '@tofygo/tokens/native';
import { StyleSheet } from 'react-native';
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

  it('sıradaki becerinin adı kalın ve tam renktir, dolan beceri sıradaki değildir', async () => {
    const weight = (view: { getByText: (text: string) => { props: { style?: unknown } } }, text: string) => (StyleSheet.flatten(view.getByText(text).props.style as never) as { fontFamily: string; color: string });
    const view = await render(<PawProgress skills={{ reading: true }} current="writing" showLabels />);
    expect(weight(view, 'Writing').fontFamily).not.toBe(weight(view, 'Reading').fontFamily);
    expect(weight(view, 'Writing').color).toBe(getTokens().text.default);
    expect(weight(view, 'Speaking').color).toBe(getTokens().text.soft);
    expect(JSON.stringify(view.toJSON())).toContain('strokeDasharray');
    await view.update(<PawProgress skills={all} current="writing" showLabels />);
    expect(JSON.stringify(view.toJSON())).not.toContain('strokeDasharray');
  });
});
