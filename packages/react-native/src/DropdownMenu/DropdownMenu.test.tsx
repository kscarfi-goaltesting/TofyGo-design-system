import { fireEvent, userEvent, waitFor } from '@testing-library/react-native';
import type { MenuEntry } from '@ds/core';
import { ChevronDownIcon, EditIcon, SendIcon, TrashIcon } from '@ds/icons';
import { escapeOf } from '../../test/escape-of.ts';
import { render } from '../../test/render.tsx';
import { styleOf } from '../../test/style-of.ts';
import { Button } from '../Button/Button.tsx';
import { IconButton } from '../IconButton/IconButton.tsx';
import { DropdownMenu } from './DropdownMenu.tsx';

const user = userEvent.setup();
const press = { rename: jest.fn(), send: jest.fn(), names: jest.fn(), remove: jest.fn() };
const items: MenuEntry[] = [
  { id: 'rename', label: 'Rename', icon: EditIcon, onPress: press.rename },
  { id: 'send', label: 'Send to parents', icon: SendIcon, onPress: press.send, disabled: true },
  { id: 'names', label: 'Show names', selected: true, onPress: press.names },
  { id: 'delete', label: 'Delete', icon: TrashIcon, tone: 'danger', onPress: press.remove },
];
const hidden = { includeHiddenElements: true };

describe('DropdownMenu', () => {
  beforeEach(() => jest.clearAllMocks());

  it('butonuyla açılır, satıra basınca işi yapar ve kapanır', async () => {
    const { getByRole, queryByText, play } = await render(<DropdownMenu trigger={<Button>Report</Button>} label="Report actions" items={items} />, { audience: 'adult' });
    const button = getByRole('button', { name: 'Report' });
    expect(button).toBeCollapsed();
    await user.press(button);
    await waitFor(() => expect(getByRole('menuitem', { name: 'Rename', ...hidden })).toBeTruthy());
    await user.press(getByRole('menuitem', { name: 'Rename', ...hidden }));
    expect(press.rename).toHaveBeenCalledTimes(1);
    expect(play).toHaveBeenLastCalledWith('tap');
    await waitFor(() => expect(queryByText('Rename', hidden)).toBeNull());
  });

  it('butondaki ok menü açıkken yukarı bakar, kapanınca döner', async () => {
    for (const trigger of [<Button icon={ChevronDownIcon}>Report</Button>, <IconButton icon={ChevronDownIcon} label="Report" />]) {
      const menu = (open: boolean) => <DropdownMenu open={open} onOpenChange={() => {}} trigger={trigger} label="Report actions" items={items} />;
      const { getByRole, update, unmount } = await render(menu(false), { audience: 'adult' });
      const turns = () => getByRole('button', { name: 'Report' }).queryAll((node) => Array.isArray(styleOf(node).transform) && JSON.stringify(styleOf(node).transform).includes('rotate')).map((node) => styleOf(node).transform);
      expect(turns()).toEqual([[{ rotate: '0deg' }]]);
      await update(menu(true));
      expect(turns()).toEqual([[{ rotate: '180deg' }]]);
      await unmount();
    }
  });

  it('seçim satırı durumunu söyler ve menüyü kapatmaz, kapalı satır iş yapmaz', async () => {
    const onOpenChange = jest.fn();
    const { getByRole } = await render(<DropdownMenu open onOpenChange={onOpenChange} trigger={<Button>Report</Button>} label="Report actions" items={items} />, { audience: 'adult' });
    await waitFor(() => expect(getByRole('checkbox', { name: 'Show names', ...hidden })).toBeChecked());
    await user.press(getByRole('checkbox', { name: 'Show names', ...hidden }));
    expect(press.names).toHaveBeenCalledTimes(1);
    await user.press(getByRole('menuitem', { name: 'Send to parents', ...hidden }));
    expect(press.send).not.toHaveBeenCalled();
    expect(onOpenChange).not.toHaveBeenCalled();
    await user.press(getByRole('menuitem', { name: 'Delete', ...hidden }));
    expect(press.remove).toHaveBeenCalledTimes(1);
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it('başlıksız menüyü okuyucu da kapatır: gizli buton ve VoiceOver hareketi', async () => {
    const onOpenChange = jest.fn();
    const { getByRole, queryByRole } = await render(<DropdownMenu open onOpenChange={onOpenChange} trigger={<Button>Report</Button>} label="Report actions" items={items} />, { audience: 'adult' });
    await waitFor(() => expect(getByRole('menuitem', { name: 'Rename', ...hidden })).toBeTruthy());
    expect(queryByRole('heading', hidden)).toBeNull();
    await user.press(getByRole('button', { name: 'Close', ...hidden }));
    expect(onOpenChange.mock.calls).toEqual([[false]]);
    await fireEvent(escapeOf(getByRole('menuitem', { name: 'Rename', ...hidden })), 'accessibilityEscape');
    expect(onOpenChange).toHaveBeenCalledTimes(2);
  });
});
