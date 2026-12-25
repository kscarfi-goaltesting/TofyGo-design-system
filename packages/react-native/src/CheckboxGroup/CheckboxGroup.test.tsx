import { StyleSheet } from 'react-native';
import { fireEvent, userEvent } from '@testing-library/react-native';
import { getTokens } from '@ds/tokens/native';
import { render } from '../../test/render.tsx';
import { giveRoom } from '../../test/room.ts';
import { CheckboxGroup } from './CheckboxGroup.tsx';

type Host = Parameters<typeof fireEvent>[0];
const user = userEvent.setup();
const days = [
  { value: 'mon', label: 'Monday' },
  { value: 'wed', label: 'Wednesday' },
  { value: 'fri', label: 'Friday', disabled: true },
];

describe('CheckboxGroup', () => {
  it('soruyu çevre söyler, seçilenler listenin sırasıyla gelir', async () => {
    const onChange = jest.fn();
    const { getByRole, getByLabelText } = await render(<CheckboxGroup label="Which days?" options={days} onChange={onChange} />);
    expect(getByLabelText('Which days?')).toBeOnTheScreen();
    await user.press(getByRole('checkbox', { name: 'Wednesday' }));
    await user.press(getByRole('checkbox', { name: 'Monday' }));
    expect(onChange.mock.calls).toEqual([[['wed']], [['mon', 'wed']]]);
    await user.press(getByRole('checkbox', { name: 'Wednesday' }));
    expect(onChange).toHaveBeenLastCalledWith(['mon']);
  });

  it('kapalı seçenek ve salt okunur grup dokunuşu saymaz', async () => {
    const onChange = jest.fn();
    const { getByRole, update } = await render(<CheckboxGroup label="Which days?" options={days} onChange={onChange} />);
    await user.press(getByRole('checkbox', { name: 'Friday' }));
    expect(getByRole('checkbox', { name: 'Friday' })).toBeDisabled();
    await update(<CheckboxGroup label="Which days?" options={days} readOnly onChange={onChange} />);
    await user.press(getByRole('checkbox', { name: 'Monday' }));
    expect(onChange).not.toHaveBeenCalled();
    // Kapalı değildir, değiştirilemez: ekran okuyucu bunu söyler.
    expect(getByRole('checkbox', { name: 'Monday' }).props.accessibilityHint).toBe('Read-only.');
  });

  it('doğru rengi yalnızca seçilendedir; "not-yet" kutuları değil grubu işaretler', async () => {
    const three = ['easy', 'medium', 'hard'].map((value) => ({ value, label: value }));
    const { box, border } = getTokens({ theme: 'light', contrast: 'normal', audience: 'child' }).choice;
    const looks = async (status: 'default' | 'correct' | 'not-yet') => {
      const { container, unmount } = await render(<CheckboxGroup label="Pick" options={three} defaultValue={['easy']} status={status} />);
      const boxes = container.queryAll((node) => StyleSheet.flatten(node.props.style)?.width === box.md).map((node) => {
        const { borderColor, backgroundColor } = StyleSheet.flatten(node.props.style);
        return [borderColor, backgroundColor];
      });
      const frames = container.queryAll((node) => StyleSheet.flatten(node.props.style)?.borderColor === border.notYet).length;
      await unmount();
      return { boxes, frames };
    };
    const plain = await looks('default');
    const correct = await looks('correct');
    const notYet = await looks('not-yet');
    expect(plain.boxes.length).toBeGreaterThanOrEqual(3);
    expect(correct.boxes.filter((box, index) => String(box) !== String(plain.boxes[index])).length).toBeLessThanOrEqual(1);
    expect(notYet.boxes).toEqual(plain.boxes);
    expect([plain.frames, correct.frames, notYet.frames]).toEqual([0, 0, 1]);
  });

  it('yan yana seçenekler ya tek satırdadır ya alt alta', async () => {
    const three = ['One', 'Two', 'Three'].map((label) => ({ value: label, label }));
    for (const [room, direction] of [[500, 'row'], [300, undefined]] as const) {
      const { container, getByTestId, unmount } = await render(<CheckboxGroup testID="row" label="Pick" orientation="horizontal" options={three} />);
      const resize = (host: Host, width: number) => fireEvent(host, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width, height: 48 } } });
      for (const cell of [...getByTestId('row').children] as Host[]) await resize(cell.children.at(-1) as Host, 120);
      await giveRoom(container, room);
      expect(StyleSheet.flatten(getByTestId('row').props.style).flexDirection).toBe(direction);
      await unmount();
    }
  });

  it('listede olmayan seçim kaybolmaz', async () => {
    const onChange = jest.fn();
    const { getByRole } = await render(<CheckboxGroup label="Which days?" options={days} defaultValue={['sun', 'wed']} onChange={onChange} />);
    await user.press(getByRole('checkbox', { name: 'Monday' }));
    expect(onChange).toHaveBeenLastCalledWith(['sun', 'mon', 'wed']);
  });
});
