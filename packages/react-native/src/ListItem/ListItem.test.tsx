import { userEvent } from '@testing-library/react-native';
import { listItemSizes } from '@tofygo/core';
import { ListenIcon } from '@tofygo/icons';
import { StyleSheet, View } from 'react-native';
import { render } from '../../test/render.tsx';
import { List, ListItem } from './ListItem.tsx';

const user = userEvent.setup();
const noop = () => {};

describe('ListItem', () => {
  it('satırın tamamı tek öğedir: adı, açıklaması ve sondaki bilgi birlikte okunur', async () => {
    const onPress = jest.fn();
    const { getByRole, onSound, onHaptic } = await render(
      <List label="Settings">
        <ListItem title="Language" description="Buttons and menus" trailing="English" icon={ListenIcon} onPress={onPress} />
      </List>,
    );
    await user.press(getByRole('button', { name: 'Language Buttons and menus English' }));
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(onSound).toHaveBeenCalledWith('tap');
    expect(onHaptic).toHaveBeenCalledWith('tap');
  });

  it('seçim söylenir ve seçim sesi ister', async () => {
    const { getByRole, onSound, update } = await render(<ListItem title="Memory Game" selected={false} onPress={noop} />);
    expect(getByRole('button')).not.toBeSelected();
    await user.press(getByRole('button'));
    expect(onSound).toHaveBeenCalledWith('select');
    await update(<ListItem title="Memory Game" selected onPress={noop} />);
    expect(getByRole('button')).toBeSelected();
  });

  it('kapalı satır okunur ve odaklanır ama basılmaz', async () => {
    const onPress = jest.fn();
    const { getByRole } = await render(<ListItem title="Spell Sprint" disabled onPress={onPress} />);
    const row = getByRole('button', { name: 'Spell Sprint' });
    await user.press(row);
    expect(onPress).not.toHaveBeenCalled();
    expect(row).toBeDisabled();
    expect(row.props.focusable).toBe(true);
  });

  it('yalnızca okunan satır kontrol değildir ama tek seferde okunur', async () => {
    const { getByTestId, queryByRole, update } = await render(<ListItem title="Students" trailing={12} testID="row" />);
    expect(queryByRole('button')).toBeNull();
    expect(getByTestId('row').props.accessible).toBe(true);
    await update(<ListItem title="Students" trailing={<View />} testID="row" />);
    expect(getByTestId('row').props.accessible).toBe(false);
  });

  it('adres yalnızca web içindir: burada satırı basılır yapmaz', async () => {
    const { queryByRole } = await render(<ListItem title="Reports" href="/reports" />);
    expect(queryByRole('button')).toBeNull();
  });

  it('boylar 40, 48 ve 56 px, dokunma alanı hep en az 48 px, boy verilmezse kitle belirler', async () => {
    const rows = (
      <List>
        {listItemSizes.map((size) => (
          <ListItem key={size} size={size} title="Go" testID={size} onPress={noop} />
        ))}
        <ListItem title="Go" testID="none" onPress={noop} />
      </List>
    );
    const heights = (screen: Awaited<ReturnType<typeof render>>) =>
      [...listItemSizes, 'none'].map((id) => {
        const row = screen.getByTestId(id);
        const { minHeight } = StyleSheet.flatten(row.props.style) as { minHeight: number };
        const slop = row.props.hitSlop as { top: number; bottom: number };
        expect(minHeight + slop.top + slop.bottom).toBeGreaterThanOrEqual(48);
        return minHeight;
      });
    const child = await render(rows);
    expect(heights(child)).toEqual([40, 48, 56, 56]);
    await child.unmount();
    expect(heights(await render(rows, { audience: 'adult' }))).toEqual([40, 48, 56, 48]);
  });
});
