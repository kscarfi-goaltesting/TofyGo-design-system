import { fireEvent, userEvent } from '@testing-library/react-native';
import { ControlGroupContext, controlSizes, FormContext, resetWarnings, type FormScope } from '@ds/core';
import { TrashIcon } from '@ds/icons';
import { Dimensions, StyleSheet } from 'react-native';
import { render } from '../../test/render.tsx';
import { styleOf } from '../../test/style-of.ts';
import { Button } from './Button.tsx';

const user = userEvent.setup();

describe('Button', () => {
  it('basılınca bir kez haber verir, sesi ve titreşimi ister', async () => {
    const onPress = jest.fn();
    const { getByRole, play } = await render(<Button onPress={onPress}>Continue</Button>);
    await user.press(getByRole('button', { name: 'Continue' }));
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(play).toHaveBeenCalledWith('press');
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

  it('gönder butonu formu gönderir; form kaydederken yalnız o bekler', async () => {
    const submit = jest.fn();
    const scope = (saving: boolean): FormScope => ({ errors: {}, saving, submit, register: () => () => {}, report: () => () => {}, focus: () => false, changed: () => {} });
    const form = (saving: boolean) => (
      <FormContext value={scope(saving)}>
        <Button submit loadingLabel="Saving…">
          Save
        </Button>
        <Button variant="quiet">Cancel</Button>
      </FormContext>
    );
    const { getByRole, update } = await render(form(false));
    await user.press(getByRole('button', { name: 'Cancel' }));
    expect(submit).not.toHaveBeenCalled();
    await user.press(getByRole('button', { name: /^Save/ }));
    expect(submit).toHaveBeenCalledTimes(1);
    await update(form(true));
    expect(getByRole('button', { name: 'Saving…' })).toBeBusy();
    expect(getByRole('button', { name: 'Cancel' })).not.toBeBusy();
    await user.press(getByRole('button', { name: 'Saving…' }));
    expect(submit).toHaveBeenCalledTimes(1);
  });

  it('grubun boyu butonun kendi boyunun önüne geçer', async () => {
    const { getByRole } = await render(
      <ControlGroupContext value={{ shape: 'rounded', size: 'sm' }}>
        <Button size="xl">Save</Button>
      </ControlGroupContext>,
    );
    expect(getByRole('button')).toHaveStyle({ minHeight: 40 });
  });

  it('sürerken ne olduğunu söyler', async () => {
    const { getByRole } = await render(
      <Button loading loadingLabel="Saving…">
        Save
      </Button>,
    );
    expect(getByRole('button', { name: 'Saving…' })).toBeBusy();
  });

  it('iş başlayınca iki söz üst üste okunmaz: giden söz beklemez, bitince belirerek döner', async () => {
    const button = (loading: boolean) => (
      <Button loading={loading} loadingLabel="Saving…">
        Save
      </Button>
    );
    const { getByText, update } = await render(button(false));
    const word = () => styleOf(getByText('Save', { includeHiddenElements: true }).parent!);
    expect(word()).toMatchObject({ opacity: 1, transitionDuration: 150 });
    await update(button(true));
    expect(word()).toMatchObject({ opacity: 0, transitionDuration: 0 });
  });

  it('sürerken okunacak söz daha çok satıra bölünüyorsa butonun yeri baştan o boydadır', async () => {
    const { getByText, getAllByText } = await render(<Button loadingLabel="Saving your changes">Save</Button>);
    const height = () => styleOf(getByText('Save').parent!).minHeight;
    // Görünen söz sonuncudur; ilki yalnızca enin yerini tutar.
    const layer = () => getAllByText('Saving your changes', { includeHiddenElements: true }).at(-1)!.parent!;
    const laidOut = (tall: number) => fireEvent(layer(), 'layout', { nativeEvent: { layout: { height: tall } } });
    await laidOut(24);
    expect(height()).toBe(0);
    await laidOut(72);
    expect(height()).toBe(72);
  });

  it('yanında ikon varken bölünen yazı ikonun yanından başlar, ikonsuz yazı ortadadır', async () => {
    const { getByText } = await render(
      <>
        <Button icon={TrashIcon} variant="danger">
          Delete the class and its reports
        </Button>
        <Button variant="secondary">Keep the class</Button>
      </>,
      { audience: 'adult' },
    );
    const align = (words: string) => (StyleSheet.flatten(getByText(words).props.style) as { textAlign?: string }).textAlign;
    expect(align('Delete the class and its reports')).toBeUndefined();
    expect(align('Keep the class')).toBe('center');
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
