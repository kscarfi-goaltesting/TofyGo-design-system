import { userEvent } from '@testing-library/react-native';
import { StyleSheet, type ViewStyle } from 'react-native';
import { FlashcardsIcon } from '@ds/icons';
import { getTokens } from '@ds/tokens/native';
import { render } from '../../test/render.tsx';
import { Heading } from '../Heading/Heading.tsx';
import { Icon } from '../Icon/Icon.tsx';
import { Stack } from '../Stack/Stack.tsx';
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

  it.each(['row', 'aligned', 'column'] as const)('genişliğini yazısından almaz: %s', async (place) => {
    const { getByTestId } = await render(
      <Stack direction={place === 'row' ? 'horizontal' : 'vertical'} align={place === 'column' ? undefined : 'center'}>
        <Card size="md" testID="card">
          {null}
        </Card>
      </Stack>,
    );
    const { basis, padding } = getTokens().card;
    // Alt alta dizide kart zaten kabı doldurur. Öbürlerinde web'deki genişliği ister ve kaptan geniş olmaz.
    const wanted = place === 'column' ? undefined : basis + 2 * padding.md;
    expect([flat(getByTestId('card')).width, flat(getByTestId('card')).maxWidth]).toEqual([wanted, wanted && '100%']);
  });
});
