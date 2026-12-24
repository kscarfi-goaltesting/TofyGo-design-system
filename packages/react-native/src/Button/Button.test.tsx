import { userEvent } from '@testing-library/react-native';
import { controlSizes, resetWarnings } from '@tofygo/core';
import { StyleSheet } from 'react-native';
import { render } from '../../test/render.tsx';
import { Button } from './Button.tsx';

const user = userEvent.setup();

describe('Button', () => {
  it('basılınca bir kez haber verir, sesi ve titreşimi ister', async () => {
    const onPress = jest.fn();
    const { getByRole, onSound, onHaptic } = await render(<Button onPress={onPress}>Continue</Button>);
    await user.press(getByRole('button', { name: 'Continue' }));
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(onSound).toHaveBeenCalledWith('button');
    expect(onHaptic).toHaveBeenCalledWith('press');
  });

  it.each([{ disabled: true }, { loading: true }])('%p iken dokunuş sayılmaz ama odaklanabilir', async (state) => {
    const onPress = jest.fn();
    const { getByRole } = await render(
      <Button onPress={onPress} testID="b" {...state}>
        Continue
      </Button>,
    );
    const button = getByRole('button');
    await user.press(button);
    expect(onPress).not.toHaveBeenCalled();
    expect(button).toBeDisabled();
    expect(button.props.focusable).toBe(true);
  });

  it('sürerken ne olduğunu söyler', async () => {
    const { getByRole } = await render(
      <Button loading loadingLabel="Saving…">
        Save
      </Button>,
    );
    expect(getByRole('button', { name: 'Saving…' })).toBeBusy();
  });

  it('boylar 32, 40, 48, 56 ve 64 px; dokunma alanı hep en az 48 px', async () => {
    const { getByTestId } = await render(
      <>
        {controlSizes.map((size) => (
          <Button key={size} size={size} testID={size}>
            Go
          </Button>
        ))}
      </>,
    );
    const heights = controlSizes.map((size) => {
      const button = getByTestId(size);
      const { minHeight } = StyleSheet.flatten(button.props.style) as { minHeight: number };
      const slop = button.props.hitSlop as { top: number; bottom: number };
      expect(minHeight + slop.top + slop.bottom).toBeGreaterThanOrEqual(48);
      return minHeight;
    });
    expect(heights).toEqual([32, 40, 48, 56, 64]);
  });

  it('boyu verilmezse kitle belirler', async () => {
    const child = await render(<Button testID="child">Go</Button>);
    expect(child.getByTestId('child')).toHaveStyle({ minHeight: 56 });
    const adult = await render(<Button testID="adult">Go</Button>, { audience: 'adult' });
    expect(adult.getByTestId('adult')).toHaveStyle({ minHeight: 48 });
  });

  it('çocuk ekranında "xs" ve "critical" geliştiriciyi bir kez uyarır, yetişkin ekranında susar', async () => {
    resetWarnings();
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    const parts = (
      <>
        <Button size="xs">Edit</Button>
        <Button size="xs">Copy</Button>
        <Button variant="critical">Delete</Button>
      </>
    );
    await render(parts, { audience: 'adult' });
    expect(warn).not.toHaveBeenCalled();
    await render(parts);
    expect(warn).toHaveBeenCalledTimes(2);
    warn.mockRestore();
  });
});
