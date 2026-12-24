import { userEvent } from '@testing-library/react-native';
import { FlashcardsIcon } from '@tofygo/icons';
import { render } from '../../test/render.tsx';
import { GameCard } from './GameCard.tsx';

const user = userEvent.setup();

describe('GameCard', () => {
  it('oyunun adını ve açıklamasını söyler, basınca açılır', async () => {
    const onPress = jest.fn();
    const { getByRole, onSound } = await render(<GameCard title="Flashcards" description="Turn a card." icon={FlashcardsIcon} onPress={onPress} />);
    await user.press(getByRole('button', { name: 'Flashcards Turn a card.' }));
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(onSound).toHaveBeenCalledWith('tap');
  });

  it('sırası gelmemiş oyun basılmaz ama ne zaman geleceği okunur', async () => {
    const { getByText, queryByRole } = await render(<GameCard title="Spell Sprint" description="Opens on Friday." />);
    expect(queryByRole('button')).toBeNull();
    expect(getByText('Opens on Friday.')).toBeTruthy();
  });

  it('biten oyun yazıyla belli olur ve yine oynanır', async () => {
    const onPress = jest.fn();
    const { getByRole, getByText } = await render(<GameCard title="Flashcards" word="hat" done onPress={onPress} />);
    expect(getByText('Done', { includeHiddenElements: true })).toBeTruthy();
    await user.press(getByRole('button', { name: /^Flashcards.*\(Done\)/ }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
