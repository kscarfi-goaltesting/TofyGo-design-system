import { Dimensions, StyleSheet } from 'react-native';
import { fireEvent, userEvent } from '@testing-library/react-native';
import { longestWord, titleLetterWidth } from '@ds/core';
import { FlashcardsIcon } from '@ds/icons';
import { render } from '../../test/render.tsx';
import { GameCard } from './GameCard.tsx';

const user = userEvent.setup();

describe('GameCard', () => {
  it('oyunun adını ve açıklamasını söyler, basınca açılır', async () => {
    const onPress = jest.fn();
    const { getByRole, play } = await render(<GameCard title="Flashcards" description="Turn a card." icon={FlashcardsIcon} onPress={onPress} />);
    await user.press(getByRole('button', { name: 'Flashcards Turn a card.' }));
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(play).toHaveBeenCalledWith('tap');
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

  it('geniş kartta ada, küçülmüş hâliyle sığacağı kadar yer ayrılır; yer yoksa ad çizimin altına iner', async () => {
    jest.spyOn(Dimensions, 'get').mockReturnValue({ width: 390, height: 844, scale: 3, fontScale: 1 });
    const { getByText } = await render(<GameCard size="lg" title="Flashcards" description="Turn a card." word="umbrella" onPress={() => {}} />);
    const beside = () => (StyleSheet.flatten(getByText('Flashcards').parent!.props.style) as { flexBasis: number }).flexBasis;
    // Başlık 28 px'tir, dörtte bir küçülmüş hâli ölçülür.
    expect(beside()).toBeCloseTo(longestWord('Flashcards') * titleLetterWidth * 28 * 0.75);
    jest.restoreAllMocks();
  });

  it('en geniş hâli yazıyla birlikte büyür: tek sütuna inen ızgarada da gözünü doldurur', async () => {
    const window = jest.spyOn(Dimensions, 'get').mockReturnValue({ width: 390, height: 844, scale: 3, fontScale: 2 });
    const { getByRole } = await render(<GameCard title="Flashcards" onPress={() => {}} />);
    expect(getByRole('button')).toHaveStyle({ width: 640, maxWidth: '100%' });
    window.mockRestore();
  });

  it('dar kartta işaretin sözü çekilir, adı yine okunur', async () => {
    const size = jest.spyOn(Dimensions, 'get').mockReturnValue({ width: 390, height: 844, scale: 3, fontScale: 1 });
    const { getByRole, queryByText } = await render(<GameCard title="Flashcards" done onPress={() => {}} />);
    const word = () => queryByText('Done', { includeHiddenElements: true });
    // İşaretin kabı: sözün iki üstündeki görünüm.
    const badge = word()!.parent!.parent!;
    const measure = (width: number) => fireEvent(badge, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width, height: 0 } } });
    await measure(163);
    expect(word()).not.toBeNull();
    await measure(110);
    expect(word()).toBeNull();
    expect(getByRole('button', { name: /^Flashcards.*\(Done\)/ })).toBeTruthy();
    size.mockRestore();
  });
});
