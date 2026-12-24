import { fireEvent, userEvent, waitFor } from '@testing-library/react-native';
import { EditIcon, TrashIcon } from '@tofygo/icons';
import { render } from '../../test/render.tsx';
import { List, ListItem } from '../ListItem/ListItem.tsx';
import { ContextMenu } from './ContextMenu.tsx';

const user = userEvent.setup();
const hidden = { includeHiddenElements: true };

it('uzun basınca ve görünen butonla aynı menü açılır', async () => {
  const [open, rename, remove] = [jest.fn(), jest.fn(), jest.fn()];
  const { getByRole, queryByText } = await render(
    <ContextMenu
      label="More for Class 4B"
      items={[
        { id: 'rename', label: 'Rename', icon: EditIcon, onPress: rename },
        { id: 'delete', label: 'Delete', icon: TrashIcon, tone: 'critical', onPress: remove },
      ]}
    >
      <List>
        <ListItem title="Class 4B" onPress={open} />
      </List>
    </ContextMenu>,
    { audience: 'adult' },
  );
  await fireEvent(getByRole('button', { name: 'Class 4B' }), 'longPress');
  expect(open).not.toHaveBeenCalled();
  await waitFor(() => expect(getByRole('menuitem', { name: 'Rename', ...hidden })).toBeTruthy());
  await user.press(getByRole('menuitem', { name: 'Rename', ...hidden }));
  expect(rename).toHaveBeenCalledTimes(1);
  await waitFor(() => expect(queryByText('Rename', hidden)).toBeNull());
  await user.press(getByRole('button', { name: 'More for Class 4B' }));
  await waitFor(() => expect(getByRole('menuitem', { name: 'Delete', ...hidden })).toBeTruthy());
  await user.press(getByRole('menuitem', { name: 'Delete', ...hidden }));
  expect(remove).toHaveBeenCalledTimes(1);
});
