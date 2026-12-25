import { StyleSheet } from 'react-native';
import { SafeAreaInsetsContext } from 'react-native-safe-area-context';
import { userEvent } from '@testing-library/react-native';
import { render } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { ActionBar } from './ActionBar.tsx';

const user = userEvent.setup();
const next = <Button>Next</Button>;

describe('ActionBar', () => {
  it('ikincil buton ana butondan önce gelir, ikisi de çalışır', async () => {
    const skip = jest.fn();
    const check = jest.fn();
    const { getAllByRole, getByRole } = await render(
      <ActionBar secondary={<Button variant="quiet" onPress={skip}>Skip</Button>}>
        <Button onPress={check}>Check</Button>
      </ActionBar>,
    );
    expect(getAllByRole('button')[0]).toHaveTextContent('Skip');
    await user.press(getByRole('button', { name: 'Skip' }));
    await user.press(getByRole('button', { name: 'Check' }));
    expect(skip).toHaveBeenCalledTimes(1);
    expect(check).toHaveBeenCalledTimes(1);
  });

  it('güvenli pay kendi boşluğundan büyükse onu bırakır', async () => {
    const { getByTestId, update } = await render(<ActionBar testID="bar">{next}</ActionBar>);
    expect(getByTestId('bar')).toHaveStyle({ paddingBottom: 24, paddingLeft: 24 });
    await update(
      <SafeAreaInsetsContext value={{ top: 0, bottom: 34, left: 0, right: 0 }}>
        <ActionBar testID="bar">{next}</ActionBar>
      </SafeAreaInsetsContext>,
    );
    expect(getByTestId('bar')).toHaveStyle({ paddingBottom: 34, paddingLeft: 24 });
  });

  it('sticky kapalıysa zemini ve çizgisi yoktur', async () => {
    const { getByTestId } = await render(<ActionBar testID="bar" sticky={false}>{next}</ActionBar>);
    expect(StyleSheet.flatten(getByTestId('bar').props.style)).not.toHaveProperty('borderTopWidth');
  });
});
