import { userEvent } from '@testing-library/react-native';
import { FlashcardsIcon } from '@tofygo/icons';
import { render } from '../../test/render.tsx';
import { Heading } from '../Heading/Heading.tsx';
import { Icon } from '../Icon/Icon.tsx';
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
