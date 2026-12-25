import { userEvent } from '@testing-library/react-native';
import { StyleSheet, type ViewStyle } from 'react-native';
import { FlashcardsIcon } from '@ds/icons';
import { render } from '../../test/render.tsx';
import { Heading } from '../Heading/Heading.tsx';
import { Icon } from '../Icon/Icon.tsx';
import { Card } from './Card.tsx';

const user = userEvent.setup();

/** Düğümün son stili. */
const flat = (node: { props: object }) => StyleSheet.flatten((node.props as { style: ViewStyle }).style) as ViewStyle;

describe('Card', () => {
  it('basılmayan kart kontrol değildir', async () => {
    const { queryByRole } = await render(<Card>{null}</Card>);
    expect(queryByRole('button')).toBeNull();
  });

  it('basılan kart tek öğedir, adı içindeki yazıdır', async () => {
    const onPress = jest.fn();
    const { getByRole } = await render(
      <Card onPress={onPress} selected>
        <Icon icon={FlashcardsIcon} />
        <Heading level={3}>Flashcards</Heading>
      </Card>,
    );
    const card = getByRole('button', { name: 'Flashcards' });
    expect(card).toBeSelected();
    await user.press(card);
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('seçili kart basılıyken kenarı incelmez: basılı ton kenarın içinde durur', async () => {
    const { getByRole } = await render(<Card selected onPress={() => {}}>{null}</Card>);
    const card = getByRole('button');
    const [tone, chosen] = card.children as { props: object }[];
    expect(Number(flat(tone!).top) + Number(flat(card).borderWidth)).toBe(flat(chosen!).borderWidth);
  });
});
