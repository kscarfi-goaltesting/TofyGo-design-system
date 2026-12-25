import { useState } from 'react';
import { fireEvent, userEvent } from '@testing-library/react-native';
import { getTokens } from '@ds/tokens/native';
import { render } from '../../test/render.tsx';
import { styleOf } from '../../test/style-of.ts';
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
    const { getByRole, play } = await render(<Tabs label="My passport" tabs={tabs} onChange={onChange} />);
    await user.press(getByRole('tab', { name: 'Stamps' }));
    expect(onChange.mock.calls).toEqual([['stamps']]);
    expect(play.mock.calls).toEqual([['select']]);
    await user.press(getByRole('button', { name: 'Pressed 0' }));
    await user.press(getByRole('tab', { name: 'Words' }));
    await user.press(getByRole('tab', { name: 'Stamps' }));
    expect(getByRole('button', { name: 'Pressed 1' })).toBeTruthy();
  });

  it('uçta yalnızca sekmenin kendi payı gizliyken devam çizgisi çıkmaz, sekme kesilince çıkar', async () => {
    const { getByLabelText, getByRole, getByTestId } = await render(<Tabs label="My passport" tabs={tabs} testID="tabs" />);
    let scroller = getByLabelText('My passport').parent!;
    while (scroller.props.onContentSizeChange === undefined) scroller = scroller.parent!;
    const padding = styleOf(getByRole('tab', { name: 'Words' })).paddingHorizontal as number;
    const lines = () =>
      getByTestId('tabs')
        .queryAll((node) => styleOf(node).width === getTokens().tabs.line && styleOf(node).position === 'absolute')
        .map((line) => styleOf(line).opacity);
    await fireEvent(scroller, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 300, height: 48 } } });
    await fireEvent(scroller, 'contentSizeChange', 300 + padding - 4, 48);
    expect(lines()).toEqual([0, 0]);
    await fireEvent(scroller, 'contentSizeChange', 300 + padding + 8, 48);
    expect(lines()).toEqual([0, 1]);
  });

  it('kapalı sekme açılmaz, seçiliye dokunmak bir şey yapmaz', async () => {
    const onChange = jest.fn();
    const { getByRole, play } = await render(<Tabs label="My passport" tabs={tabs} onChange={onChange} />);
    expect(getByRole('tab', { name: 'Closed' })).toBeDisabled();
    await user.press(getByRole('tab', { name: 'Closed' }));
    await user.press(getByRole('tab', { name: 'Words' }));
    expect(onChange).not.toHaveBeenCalled();
    expect(play).not.toHaveBeenCalled();
  });
});
