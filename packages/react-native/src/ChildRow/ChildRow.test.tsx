import { userEvent } from '@testing-library/react-native';
import { render } from '../../test/render.tsx';
import { List } from '../ListItem/ListItem.tsx';
import { ChildRow } from './ChildRow.tsx';

const user = userEvent.setup();
const adult = { audience: 'adult' } as const;

describe('ChildRow', () => {
  it('adı ve son işi tek satırda okunur, tamamı dokunulur', async () => {
    const onPress = jest.fn();
    const screen = await render(
      <List label="Class 4B">
        <ChildRow name="Deniz" activity="Finished London, yesterday" onPress={onPress} />
      </List>,
      adult,
    );
    await user.press(screen.getByRole('button', { name: /Deniz.*Finished London, yesterday/ }));
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(screen.onSound).toHaveBeenCalledWith('tap');
  });

  it('seçilen satır söylenir, kapalı satır iş yapmaz', async () => {
    const onPress = jest.fn();
    const screen = await render(
      <>
        <ChildRow name="Deniz" activity="Finished London" selected onPress={onPress} />
        <ChildRow name="Ada" activity="Joins on Monday" disabled onPress={onPress} />
      </>,
      adult,
    );
    expect(screen.getByRole('button', { name: /Deniz/ })).toBeSelected();
    const off = screen.getByRole('button', { name: /Ada/ });
    expect(off).toBeDisabled();
    await user.press(off);
    expect(onPress).not.toHaveBeenCalled();
  });
});
