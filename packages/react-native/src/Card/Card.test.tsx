import { userEvent } from '@testing-library/react-native';
import { FlashcardsIcon } from '@tofygo/icons';
import { StyleSheet } from 'react-native';
import { render } from '../../test/render.tsx';
import { Heading } from '../Heading/Heading.tsx';
import { Icon } from '../Icon/Icon.tsx';
import { Stack } from '../Stack/Stack.tsx';
import { Card } from './Card.tsx';

const user = userEvent.setup();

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
});

describe('Stack', () => {
  it('alt alta dizideki `grow` parça yüksekliğini içeriğinden alır, yan yana dizide payını', async () => {
    const { getByTestId } = await render(
      <Stack>
        <Stack grow testID="in-column">
          {null}
        </Stack>
        <Stack direction="horizontal">
          <Stack grow testID="in-row">
            {null}
          </Stack>
          <Card testID="card">
            <Stack grow testID="in-card">
              {null}
            </Stack>
          </Card>
        </Stack>
      </Stack>,
    );
    const basis = (id: string) => (StyleSheet.flatten(getByTestId(id).props.style) as { flexBasis: unknown }).flexBasis;
    expect([basis('in-column'), basis('in-row'), basis('in-card')]).toEqual(['auto', 0, 'auto']);
  });
});
