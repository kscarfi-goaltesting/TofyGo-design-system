import { userEvent } from '@testing-library/react-native';
import { render } from '../../test/render.tsx';
import { LetterTile } from './LetterTile.tsx';

const user = userEvent.setup();

describe('LetterTile', () => {
  it('harfi söyler, basınca harf sesi ister', async () => {
    const onPress = jest.fn();
    const { getByRole, onSound } = await render(<LetterTile letter="b" onPress={onPress} />);
    await user.press(getByRole('button', { name: 'Letter b' }));
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(onSound).toHaveBeenCalledWith('letter');
  });

  it('yerine giden, doğru ve kapalı harf basılmaz', async () => {
    const onPress = jest.fn();
    const { getByRole, queryByText, update } = await render(<LetterTile letter="b" status="placed" onPress={onPress} />);
    await user.press(getByRole('button', { name: 'Letter b, in the word' }));
    expect(queryByText('b')).toBeNull();
    await update(<LetterTile letter="b" status="correct" onPress={onPress} />);
    await user.press(getByRole('button', { name: 'Letter b, in place' }));
    await update(<LetterTile letter="b" status="disabled" onPress={onPress} />);
    await user.press(getByRole('button', { name: 'Letter b' }));
    expect(onPress).not.toHaveBeenCalled();
  });

  it('basılmayan harf yalnızca okunur', async () => {
    const { getByRole, queryByRole } = await render(<LetterTile letter="b" />);
    expect(getByRole('img', { name: 'Letter b' })).toBeTruthy();
    expect(queryByRole('button')).toBeNull();
  });
});
