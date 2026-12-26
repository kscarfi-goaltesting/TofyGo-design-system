import { fireEvent, userEvent } from '@testing-library/react-native';
import type { ComponentProps } from 'react';
import { Dimensions, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaInsetsContext } from 'react-native-safe-area-context';
import { FormContext, useForm } from '@ds/core';
import { getTokens } from '@ds/tokens/native';
import { render } from '../../test/render.tsx';
import { ActionBar } from '../ActionBar/ActionBar.tsx';
import { Button } from '../Button/Button.tsx';
import { Checkbox } from '../Checkbox/Checkbox.tsx';
import { SafeAreaScreen } from '../SafeAreaScreen/SafeAreaScreen.tsx';
import { TextField } from '../TextField/TextField.tsx';
import { KeyboardAwareForm } from './KeyboardAwareForm.tsx';

// Klavyenin kendisi testte yoktur: kitaplığa ne söylendiğine bakılır.
jest.mock('react-native-keyboard-controller', () => {
  const { ScrollView, View: Box } = jest.requireActual<typeof import('react-native')>('react-native');
  return {
    KeyboardProvider: ({ children }: { children: unknown }) => children,
    KeyboardAwareScrollView: (props: ComponentProps<typeof ScrollView>) => <ScrollView testID="scroll" {...props} />,
    KeyboardStickyView: (props: ComponentProps<typeof Box>) => <Box testID="sticky" {...props} />,
  };
});

const user = userEvent.setup();
/** Jest'in penceresi tablet boyundadır: ekranın kenarı geniştir. */
const side = getTokens({ theme: 'light' }).safeAreaScreen.padding.wide;

describe('KeyboardAwareForm', () => {
  it('odaktaki alanın altında ana butonun boyu ve bir satır ileti kadar yer kalır', async () => {
    const { getByTestId } = await render(
      <KeyboardAwareForm footer={<Button>Save</Button>}>
        <TextField label="Name" />
      </KeyboardAwareForm>,
    );
    await fireEvent(getByTestId('sticky'), 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 390, height: 88 } } });
    const { field, keyboardAwareForm, type } = getTokens();
    const note = field.gap + type.helper.lineHeight * Dimensions.get('window').fontScale;
    expect(getByTestId('scroll').props.bottomOffset).toBe(88 + keyboardAwareForm.clearance + note);
  });

  it('klavye açıkken butona ilk dokunuş sayılır', async () => {
    const onPress = jest.fn();
    const { getByRole, getByTestId, queryByTestId, update } = await render(
      <KeyboardAwareForm footer={<Button onPress={onPress}>Save</Button>}>
        <TextField label="Name" />
      </KeyboardAwareForm>,
    );
    expect(getByTestId('scroll').props.keyboardShouldPersistTaps).toBe('handled');
    await user.press(getByRole('button', { name: 'Save' }));
    expect(onPress).toHaveBeenCalledTimes(1);
    await update(
      <KeyboardAwareForm>
        <TextField label="Name" />
      </KeyboardAwareForm>,
    );
    expect(queryByTestId('sticky')).toBeNull();
  });

  it('ekranın içinde kenardan kenara uzanır', async () => {
    const { getByTestId } = await render(
      <SafeAreaScreen>
        <KeyboardAwareForm testID="form">
          <View />
        </KeyboardAwareForm>
      </SafeAreaScreen>,
    );
    expect(getByTestId('form')).toHaveStyle({ marginHorizontal: -side, marginBottom: -side });
  });

  it('ekranın bıraktığı güvenli payı alttaki butona geri verir, içeriğin altında ikinci kez bırakmaz', async () => {
    const { getByTestId } = await render(
      <SafeAreaInsetsContext value={{ top: 59, right: 0, bottom: 34, left: 0 }}>
        <SafeAreaScreen>
          <KeyboardAwareForm
            footer={
              <ActionBar testID="bar">
                <Button>Save</Button>
              </ActionBar>
            }
          >
            <TextField label="Name" />
          </KeyboardAwareForm>
        </SafeAreaScreen>
      </SafeAreaInsetsContext>,
    );
    expect(getByTestId('bar')).toHaveStyle({ paddingBottom: 34 });
    expect(StyleSheet.flatten(getByTestId('scroll').props.contentContainerStyle)).toMatchObject({ paddingBottom: side });
    // Klavye açıkken payın 24 pikselden fazlası klavyenin arkasındadır.
    expect(getByTestId('sticky').props.offset).toEqual({ closed: 0, opened: 10 });
  });

  it('gidilen alan yazılan bir alan değilse form ona kayar: klavye açılmadığı için kitaplık kaydırmaz', async () => {
    type Box = { scrollTo: (to: object) => void; measureInWindow: (done: (x: number, y: number, width: number, height: number) => void) => void };
    const scrollTo = jest.spyOn(ScrollView.prototype as unknown as Box, 'scrollTo').mockImplementation(() => {});
    const measure = jest.spyOn(ScrollView.prototype as unknown as Box, 'measureInWindow');
    function Terms() {
      const { scope } = useForm({ onSubmit: () => {} });
      return (
        <FormContext value={scope}>
          <KeyboardAwareForm footer={<Button onPress={() => scope.focus('terms')}>Show it</Button>}>
            <Checkbox name="terms" label="I agree to the terms" />
          </KeyboardAwareForm>
        </FormContext>
      );
    }
    const { getByRole } = await render(<Terms />, { audience: 'adult' });
    // Kutu ekranın altında, 900. pikselde; görünen yer 100'den 600'e kadar. Altında 48 pay kalır.
    measure.mockImplementationOnce((done) => done(20, 900, 300, 48)).mockImplementationOnce((done) => done(0, 100, 375, 500));
    await user.press(getByRole('button', { name: 'Show it' }));
    expect(scrollTo).toHaveBeenLastCalledWith({ y: 396, animated: true });
    scrollTo.mockRestore();
    measure.mockRestore();
  });
});
