import { StyleSheet } from 'react-native';
import { userEvent } from '@testing-library/react-native';
import type { TestInstance } from 'test-renderer';
import { render } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { Checkbox } from '../Checkbox/Checkbox.tsx';
import { Grid } from '../Grid/Grid.tsx';
import { TextField } from '../TextField/TextField.tsx';
import { Fieldset } from './Fieldset.tsx';

const user = userEvent.setup();

describe('Fieldset', () => {
  it('başlık grubun adıdır ve yazısı da okunur', async () => {
    const { getByLabelText, getByText } = await render(
      <Fieldset legend="Your child" description="Only you can see this.">
        <TextField label="Name" />
      </Fieldset>,
    );
    expect(getByLabelText('Your child')).toBeOnTheScreen();
    expect(getByText('Your child')).toBeOnTheScreen();
  });

  it('ızgara gözünde de alanlar kendi boyundadır, gözün boyunu paylaşmaz', async () => {
    const { getByTestId } = await render(
      <Grid>
        <Fieldset legend="About you" testID="fields">
          <TextField label="Word" />
        </Fieldset>
      </Grid>,
    );
    const [field] = getByTestId('fields').children as TestInstance[];
    expect(StyleSheet.flatten(field!.props.style).flex).toBeUndefined();
  });

  it('kapanınca içindeki alan ve buton da kapanır', async () => {
    const onPress = jest.fn();
    const { getByRole, getByLabelText } = await render(
      <Fieldset legend="Your child" disabled>
        <TextField label="Name" />
        <Checkbox label="Weekly report" />
        <Button onPress={onPress}>Add a photo</Button>
      </Fieldset>,
    );
    expect(getByLabelText('Name')).toBeDisabled();
    expect(getByRole('checkbox')).toBeDisabled();
    await user.press(getByRole('button'));
    expect(onPress).not.toHaveBeenCalled();
  });
});
