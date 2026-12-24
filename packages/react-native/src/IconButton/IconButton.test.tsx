import { userEvent } from '@testing-library/react-native';
import { controlSizes, resetWarnings } from '@tofygo/core';
import { ListenIcon, StarIcon } from '@tofygo/icons';
import { StyleSheet } from 'react-native';
import { render } from '../../test/render.tsx';
import { IconButton } from './IconButton.tsx';

const user = userEvent.setup();

describe('IconButton', () => {
  it('adı vardır, basılınca haber verir', async () => {
    const onPress = jest.fn();
    const { getByRole, onSound } = await render(<IconButton icon={ListenIcon} label="Listen to apple" onPress={onPress} />);
    await user.press(getByRole('button', { name: 'Listen to apple' }));
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(onSound).toHaveBeenCalledWith('tap');
  });

  it('seçim butonu durumunu söyler', async () => {
    const { getByRole, update } = await render(<IconButton icon={StarIcon} label="Save" selected={false} />);
    expect(getByRole('button')).not.toBeSelected();
    await update(<IconButton icon={StarIcon} label="Save" selected />);
    expect(getByRole('button')).toBeSelected();
  });

  it('sürerken ve kapalıyken basılmaz, sürdüğünü söyler', async () => {
    const onPress = jest.fn();
    const { getByRole, update } = await render(<IconButton icon={ListenIcon} label="Listen" loading onPress={onPress} />);
    await user.press(getByRole('button', { name: 'Listen, Loading' }));
    expect(getByRole('button')).toBeBusy();
    await update(<IconButton icon={ListenIcon} label="Listen" disabled onPress={onPress} />);
    await user.press(getByRole('button'));
    expect(getByRole('button')).toBeDisabled();
    expect(onPress).not.toHaveBeenCalled();
  });

  it('her boyda dokunma alanı en az 48 × 48 px', async () => {
    const { getByTestId } = await render(
      <>
        {controlSizes.map((size) => (
          <IconButton key={size} size={size} testID={size} icon={ListenIcon} label={size} />
        ))}
      </>,
    );
    for (const size of controlSizes) {
      const button = getByTestId(size);
      const { width, height } = StyleSheet.flatten(button.props.style) as { width: number; height: number };
      const slop = { top: 0, bottom: 0, left: 0, right: 0, ...(button.props.hitSlop as object) };
      expect(width + slop.left + slop.right).toBeGreaterThanOrEqual(48);
      expect(height + slop.top + slop.bottom).toBeGreaterThanOrEqual(48);
    }
  });

  it('çocuk ekranında "xs" ve "critical" geliştiriciyi bir kez uyarır, yetişkin ekranında susar', async () => {
    resetWarnings();
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    const parts = (
      <>
        <IconButton icon={StarIcon} label="Close" size="xs" />
        <IconButton icon={StarIcon} label="Delete" variant="critical" />
      </>
    );
    await render(parts, { audience: 'adult' });
    expect(warn).not.toHaveBeenCalled();
    await render(parts);
    expect(warn).toHaveBeenCalledTimes(2);
    warn.mockRestore();
  });
});
