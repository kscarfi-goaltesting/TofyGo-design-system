import { fireEvent, userEvent, waitFor } from '@testing-library/react-native';
import { StyleSheet } from 'react-native';
import type { ToolbarItem } from '@ds/core';
import { CopyIcon, PinIcon, ShareIcon, TrashIcon } from '@ds/icons';
import { render } from '../../test/render.tsx';
import { Toolbar } from './Toolbar.tsx';

const user = userEvent.setup();
const onPress = jest.fn();
const items: ToolbarItem[] = [
  { id: 'pin', label: 'Pin', icon: PinIcon, selected: true, onPress: () => onPress('pin') },
  { id: 'copy', label: 'Copy', icon: CopyIcon, onPress: () => onPress('copy') },
  { type: 'separator', id: 'line' },
  { id: 'share', label: 'Share', icon: ShareIcon, onPress: () => onPress('share') },
  { id: 'delete', label: 'Delete', icon: TrashIcon, onPress: () => onPress('delete'), disabled: true },
];
const layout = (width: number) => ({ nativeEvent: { layout: { x: 0, y: 0, width, height: 48 } } });

describe('Toolbar', () => {
  beforeEach(() => onPress.mockClear());

  it('adıyla okunur; hepsi sığıyorsa menü yoktur, basınca iş yapılır', async () => {
    const { getByRole, getByLabelText, getAllByRole, play } = await render(<Toolbar label="Lesson actions" items={items} testID="bar" />);
    await fireEvent(getByLabelText('Lesson actions'), 'layout', layout(400));
    expect(getAllByRole('button').map((button) => button.props['aria-label'] ?? button.props.accessibilityLabel)).toEqual(['Pin', 'Copy', 'Share', 'Delete']);
    await user.press(getByRole('button', { name: 'Copy' }));
    expect(onPress).toHaveBeenCalledWith('copy');
    expect(play).toHaveBeenLastCalledWith('tap');
    expect(getByRole('button', { name: 'Pin' })).toBeSelected();
    await user.press(getByRole('button', { name: 'Delete' }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('ölçülene kadar görünmez, yeri ayrılıdır', async () => {
    const { getByTestId } = await render(<Toolbar label="Lesson actions" items={items} testID="bar" />);
    expect(getByTestId('bar')).toHaveStyle({ opacity: 0, minHeight: 48, overflow: 'hidden' });
    await fireEvent(getByTestId('bar'), 'layout', layout(400));
    // Ölçülünce sıra kesmez: odak halkası butonun dışına taşar.
    const { opacity, overflow } = StyleSheet.flatten(getByTestId('bar').props.style) as { opacity?: number; overflow?: string };
    expect([opacity, overflow]).toEqual([undefined, undefined]);
  });

  it('sığmayan işler "More" menüsündedir ve oradan çalışır', async () => {
    const { getByRole, getByLabelText, queryByRole } = await render(<Toolbar label="Lesson actions" items={items} />);
    await fireEvent(getByLabelText('Lesson actions'), 'layout', layout(48 * 3 + 8));
    expect(queryByRole('button', { name: 'Share' })).toBeNull();
    await user.press(getByRole('button', { name: 'More actions' }));
    const row = { name: 'Share', includeHiddenElements: true };
    await waitFor(() => expect(getByRole('menuitem', row)).toBeTruthy());
    await user.press(getByRole('menuitem', row));
    await waitFor(() => expect(onPress).toHaveBeenCalledWith('share'));
  });

  it('butonun adı ipucu olarak yinelenmez', async () => {
    const { getByRole, getByLabelText } = await render(<Toolbar label="Lesson actions" items={items} />);
    await fireEvent(getByLabelText('Lesson actions'), 'layout', layout(400));
    expect(getByRole('button', { name: 'Copy' }).props.accessibilityHint).toBeUndefined();
  });

  it('dokunma alanları arasında üç boyda da 8 nokta kalır', async () => {
    for (const [size, tool] of [['xs', 32], ['sm', 40], ['md', 48]] as const) {
      const { getByLabelText, getByRole, unmount } = await render(<Toolbar label="Lesson actions" items={items} size={size} />, { audience: 'adult' });
      await fireEvent(getByLabelText('Lesson actions'), 'layout', layout(600));
      const { gap } = StyleSheet.flatten(getByLabelText('Lesson actions').props.style) as { gap: number };
      const { left, right } = getByRole('button', { name: 'Copy' }).props.hitSlop as { left: number; right: number };
      expect(tool + left + right).toBeGreaterThanOrEqual(48);
      expect(gap - left - right).toBeGreaterThanOrEqual(8);
      await unmount();
    }
  });
});
