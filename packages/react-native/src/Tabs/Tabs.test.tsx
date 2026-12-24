import { useState } from 'react';
import { userEvent } from '@testing-library/react-native';
import { render } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { Tabs } from './Tabs.tsx';

const user = userEvent.setup();

function Counter() {
  const [count, setCount] = useState(0);
  return <Button onPress={() => setCount(count + 1)}>{`Pressed ${count}`}</Button>;
}
const tabs = [
  { id: 'words', label: 'Words', content: 'Twelve new words' },
  { id: 'stamps', label: 'Stamps', content: <Counter /> },
  { id: 'closed', label: 'Closed', content: 'Not yet', disabled: true },
];

describe('Tabs', () => {
  it('ilk sekme seçilidir; görülmemiş panel çizilmez', async () => {
    const { getByRole, getByText, queryByRole } = await render(<Tabs label="My passport" tabs={tabs} />);
    expect(getByRole('tab', { name: 'Words' })).toBeSelected();
    expect(getByText('Twelve new words')).toBeTruthy();
    expect(queryByRole('button', { name: 'Pressed 0' })).toBeNull();
  });

  it('dokununca değişir, ses verir; gizlenen panel hâlini korur', async () => {
    const onChange = jest.fn();
    const { getByRole, onSound } = await render(<Tabs label="My passport" tabs={tabs} onChange={onChange} />);
    await user.press(getByRole('tab', { name: 'Stamps' }));
    expect(onChange.mock.calls).toEqual([['stamps']]);
    expect(onSound.mock.calls).toEqual([['select']]);
    await user.press(getByRole('button', { name: 'Pressed 0' }));
    await user.press(getByRole('tab', { name: 'Words' }));
    await user.press(getByRole('tab', { name: 'Stamps' }));
    expect(getByRole('button', { name: 'Pressed 1' })).toBeTruthy();
  });

  it('kapalı sekme açılmaz, seçiliye dokunmak bir şey yapmaz', async () => {
    const onChange = jest.fn();
    const { getByRole, onSound } = await render(<Tabs label="My passport" tabs={tabs} onChange={onChange} />);
    expect(getByRole('tab', { name: 'Closed' })).toBeDisabled();
    await user.press(getByRole('tab', { name: 'Closed' }));
    await user.press(getByRole('tab', { name: 'Words' }));
    expect(onChange).not.toHaveBeenCalled();
    expect(onSound).not.toHaveBeenCalled();
  });
});
