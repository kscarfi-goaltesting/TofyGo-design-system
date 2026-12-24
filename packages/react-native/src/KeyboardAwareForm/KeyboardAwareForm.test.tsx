import { fireEvent, userEvent } from '@testing-library/react-native';
import type { ComponentProps } from 'react';
import { View } from 'react-native';
import { render } from '../../test/render.tsx';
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
});
