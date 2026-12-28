import { StyleSheet } from 'react-native';
import { fireEvent, userEvent } from '@testing-library/react-native';
import { getTokens } from '@ds/tokens/native';
import { render } from '../../test/render.tsx';
import { giveRoom } from '../../test/room.ts';
import { RadioGroup } from './RadioGroup.tsx';

type Host = Parameters<typeof fireEvent>[0];
const user = userEvent.setup();
const levels = [
  { value: 'easy', label: 'Easy' },
  { value: 'medium', label: 'Medium' },
  { value: 'hard', label: 'Hard', disabled: true },
];

describe('RadioGroup', () => {
  it('her seçenek sırasını söyler, dokunulan seçilir', async () => {
    const onChange = jest.fn();
    const { getByRole } = await render(<RadioGroup label="How hard?" options={levels} defaultValue="easy" onChange={onChange} />);
    expect(getByRole('radio', { name: 'Medium' })).toHaveAccessibilityValue({ text: '2 of 3' });
    await user.press(getByRole('radio', { name: 'Medium' }));
    expect(getByRole('radio', { name: 'Medium' })).toBeChecked();
    expect(getByRole('radio', { name: 'Easy' })).not.toBeChecked();
    expect(onChange.mock.calls).toEqual([['medium']]);
  });

  it('seçili olana ve kapalı olana dokunuş ses çıkarmaz', async () => {
    const onChange = jest.fn();
    const { getByRole, play } = await render(<RadioGroup label="How hard?" options={levels} defaultValue="easy" onChange={onChange} />);
    await user.press(getByRole('radio', { name: 'Easy' }));
    await user.press(getByRole('radio', { name: 'Hard' }));
    expect(onChange).not.toHaveBeenCalled();
    expect(play).not.toHaveBeenCalled();
  });

  it('doğru rengi yalnızca seçilendedir; "not-yet" kutuları değil grubu işaretler', async () => {
    const three = ['easy', 'medium', 'hard'].map((value) => ({ value, label: value }));
    const { box, border } = getTokens({ theme: 'light', contrast: 'normal', audience: 'child' }).choice;
    const looks = async (status: 'default' | 'correct' | 'not-yet') => {
      const { container, unmount } = await render(<RadioGroup label="Pick" options={three} defaultValue="easy" status={status} />);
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
      const { container, getByTestId, unmount } = await render(<RadioGroup testID="row" label="Pick" orientation="horizontal" options={three} />);
      const resize = (host: Host, width: number) => fireEvent(host, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width, height: 48 } } });
      for (const cell of [...getByTestId('row').children] as Host[]) await resize(cell.children.at(-1) as Host, 120);
      await giveRoom(container, room);
      expect(StyleSheet.flatten(getByTestId('row').props.style).flexDirection).toBe(direction);
      await unmount();
    }
  });
});
