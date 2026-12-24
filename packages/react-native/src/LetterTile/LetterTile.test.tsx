import { Dimensions, StyleSheet } from 'react-native';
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

  it('taş yazıyla birlikte büyür', async () => {
    const size = jest.spyOn(Dimensions, 'get');
    const boxes: unknown[] = [];
    for (const fontScale of [1, 2]) {
      size.mockReturnValue({ width: 390, height: 844, scale: 3, fontScale });
      const { getByRole, unmount } = await render(<LetterTile letter="m" />);
      const { width, height } = StyleSheet.flatten(getByRole('img').props.style);
      boxes.push([Math.round(width as number), Math.round(height as number)]);
      await unmount();
    }
    expect(boxes).toEqual([[48, 56], [73, 90]]);
    size.mockRestore();
  });
});
