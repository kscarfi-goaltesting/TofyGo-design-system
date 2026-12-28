import { fireEvent, userEvent } from '@testing-library/react-native';
import { StyleSheet } from 'react-native';
import { StarIcon } from '@ds/icons';
import { getTokens } from '@ds/tokens/native';
import { render } from '../../test/render.tsx';
import { Chip } from './Chip.tsx';

const user = userEvent.setup();

describe('Chip', () => {
  it('yalnızca okunan çip buton değildir', async () => {
    const { getByText, queryByRole } = await render(<Chip icon={StarIcon}>Reading</Chip>);
    expect(getByText('Reading')).toBeTruthy();
    expect(queryByRole('button')).toBeNull();
  });

  it('seçilir ve bırakılır', async () => {
    const onChange = jest.fn();
    const { getByRole, play } = await render(<Chip onChange={onChange}>Animals</Chip>);
    expect(getByRole('button', { name: 'Animals' })).not.toBeSelected();
    await user.press(getByRole('button'));
    expect(getByRole('button')).toBeSelected();
    await user.press(getByRole('button'));
    expect(onChange.mock.calls).toEqual([[true], [false]]);
    expect(play.mock.calls).toEqual([['select'], ['select']]);
  });

  it('kaldırma butonu neyi kaldırdığını söyler, seçimi değiştirmez', async () => {
    const onRemove = jest.fn();
    const onChange = jest.fn();
    const { getByRole } = await render(
      <Chip selected onChange={onChange} onRemove={onRemove}>
        Animals
      </Chip>,
    );
    await user.press(getByRole('button', { name: 'Remove Animals' }));
    expect(onRemove).toHaveBeenCalledTimes(1);
    expect(onChange).not.toHaveBeenCalled();
  });

  it('kaldırma butonunun odak halkası dairenin içindedir, yazının üstüne binmez', async () => {
    const { getByRole } = await render(<Chip onRemove={() => {}}>Class 4B</Chip>);
    await fireEvent(getByRole('button'), 'focus', {});
    const { focus } = getTokens().lineWidth;
    expect(getByRole('button')).toHaveStyle({ outlineWidth: focus, outlineOffset: -focus });
  });

  it('küçük çip 48 px alandan basılır', async () => {
    const { getByRole } = await render(
      <Chip size="sm" onPress={() => {}}>
        A1
      </Chip>,
    );
    expect(getByRole('button').props.hitSlop).toMatchObject({ top: 4, bottom: 4 });
  });

  it('kapalıyken basılmaz', async () => {
    const onChange = jest.fn();
    const { getByRole } = await render(
      <Chip disabled onChange={onChange}>
        Animals
      </Chip>,
    );
    expect(getByRole('button')).toBeDisabled();
    await user.press(getByRole('button'));
    expect(onChange).not.toHaveBeenCalled();
  });

  it('dokunma alanının çipten taşan kısmını çip kendi ayırır', async () => {
    const { getByTestId } = await render(
      <>
        <Chip testID="small" size="sm" onPress={() => {}}>
          A1
        </Chip>
        <Chip testID="read" size="sm">
          A2
        </Chip>
      </>,
    );
    expect(StyleSheet.flatten(getByTestId('small').props.style).marginVertical).toBe(4);
    expect(StyleSheet.flatten(getByTestId('read').props.style).marginVertical ?? 0).toBe(0);
  });
});
