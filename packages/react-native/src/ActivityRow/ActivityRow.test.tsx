import { userEvent } from '@testing-library/react-native';
import { ListeningIcon } from '@tofygo/icons';
import { render } from '../../test/render.tsx';
import { ActivityRow } from './ActivityRow.tsx';

const user = userEvent.setup();
const adult = { audience: 'adult' } as const;

describe('ActivityRow', () => {
  it('ne yapıldığını, ne zaman olduğunu ve sonucu yazar; dokunulmuyorsa buton değildir', async () => {
    const screen = await render(<ActivityRow title="Listening in London" time="Today, 17:40" result="8 of 10 words" icon={ListeningIcon} />, adult);
    for (const text of ['Listening in London', 'Today, 17:40', '8 of 10 words']) expect(screen.getByText(text)).toBeOnTheScreen();
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('dokunulan satırın tamamı basılır', async () => {
    const onPress = jest.fn();
    const screen = await render(<ActivityRow title="Listening in London" time="Today, 17:40" onPress={onPress} />, adult);
    await user.press(screen.getByRole('button', { name: /Listening in London/ }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
