import { userEvent } from '@testing-library/react-native';
import { listItemSizes } from '@ds/core';
import { ListeningIcon } from '@ds/icons';
import { StyleSheet } from 'react-native';
import { render } from '../../test/render.tsx';
import { Timestamp } from '../Timestamp/Timestamp.tsx';
import { ActivityRow } from './ActivityRow.tsx';

const user = userEvent.setup();
const adult = { audience: 'adult' } as const;

describe('ActivityRow', () => {
  it('ne yapıldığını, ne zaman olduğunu ve sonucu yazar; dokunulmuyorsa buton değildir', async () => {
    const screen = await render(<ActivityRow title="Listening in London" time="Today, 17:40" result="8 of 10 words" icon={ListeningIcon} />, adult);
    for (const text of ['Listening in London', 'Today, 17:40', '8 of 10 words']) expect(screen.getByText(text)).toBeOnTheScreen();
    expect(screen.queryByRole('button')).toBeNull();
  });

  it.each(listItemSizes)('%s boyunda `Timestamp` ile verilen zaman satırın sakin yazısını alır ve adıyla birlikte okunur', async (size) => {
    const screen = await render(<ActivityRow size={size} title="Listening in London" time={<Timestamp value={Date.now() - 12 * 60_000} testID="when" />} result="8 of 10 words" onPress={() => {}} />, adult);
    // Kendi boyu ve rengi yoktur: ikisini de içinde durduğu yazıdan alır.
    expect(StyleSheet.flatten(screen.getByTestId('when').props.style)).toEqual({});
    expect(screen.getByRole('button', { name: 'Listening in London 12 minutes ago 8 of 10 words' })).toBeOnTheScreen();
  });

  it('dokunulan satırın tamamı basılır', async () => {
    const onPress = jest.fn();
    const screen = await render(<ActivityRow title="Listening in London" time="Today, 17:40" onPress={onPress} />, adult);
    await user.press(screen.getByRole('button', { name: /Listening in London/ }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
