import { fireEvent, userEvent } from '@testing-library/react-native';
import type { ComponentProps } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaInsetsContext } from 'react-native-safe-area-context';
import { render } from '../../test/render.tsx';
import { ActionBar } from '../ActionBar/ActionBar.tsx';
import { Button } from '../Button/Button.tsx';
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

describe('KeyboardAwareForm', () => {
  it('odaktaki alanın altında ana butonun boyu kadar yer kalır', async () => {
    const { getByTestId } = await render(
      <KeyboardAwareForm footer={<Button>Save</Button>}>
        <TextField label="Name" />
      </KeyboardAwareForm>,
    );
    await fireEvent(getByTestId('sticky'), 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 390, height: 88 } } });
    expect(getByTestId('scroll').props.bottomOffset).toBe(88 + 24);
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
    expect(getByTestId('form')).toHaveStyle({ marginHorizontal: -24, marginBottom: -24 });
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
    expect(StyleSheet.flatten(getByTestId('scroll').props.contentContainerStyle)).toMatchObject({ paddingBottom: 24 });
    // Klavye açıkken payın 24 pikselden fazlası klavyenin arkasındadır.
    expect(getByTestId('sticky').props.offset).toEqual({ closed: 0, opened: 10 });
  });
});
