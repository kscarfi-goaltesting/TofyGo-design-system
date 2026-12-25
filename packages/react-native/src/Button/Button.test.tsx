import { fireEvent, userEvent } from '@testing-library/react-native';
import { controlSizes, resetWarnings } from '@ds/core';
import { TrashIcon } from '@ds/icons';
import { Dimensions, StyleSheet } from 'react-native';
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

  it('kelimeyi ortadan bölen satır yazıyı küçültür, 15 px altına indirmez; sığan yazının boyu değişmez', async () => {
    jest.spyOn(Dimensions, 'get').mockReturnValue({ width: 360, height: 800, scale: 3, fontScale: 1 });
    const lines = (...parts: [string, number][]) => ({ nativeEvent: { lines: parts.map(([text, width]) => ({ text, width })) } });
    const { getByText } = await render(<Button>Continue</Button>);
    const size = () => (StyleSheet.flatten(getByText('Continue').props.style) as { fontSize: number }).fontSize;
    const whole = size();
    await fireEvent(getByText('Continue'), 'textLayout', lines(['Continue', 90]));
    expect(size()).toBe(whole);
    await fireEvent(getByText('Continue'), 'textLayout', lines(['Continu', 84], ['e', 10]));
    expect(size()).toBeLessThan(whole);
    expect(size()).toBeGreaterThanOrEqual(15);
    jest.restoreAllMocks();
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

  it('çocuk ekranında "xs" ve "danger" geliştiriciyi bir kez uyarır, yetişkin ekranında susar', async () => {
    resetWarnings();
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    const parts = (
      <>
        <Button size="xs">Edit</Button>
        <Button size="xs">Copy</Button>
        <Button variant="danger" icon={TrashIcon}>Delete</Button>
      </>
    );
    await render(parts, { audience: 'adult' });
    expect(warn).not.toHaveBeenCalled();
    await render(parts);
    expect(warn).toHaveBeenCalledTimes(2);
    warn.mockRestore();
  });
});
