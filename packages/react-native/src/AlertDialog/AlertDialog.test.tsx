import { act, fireEvent, userEvent, waitFor } from '@testing-library/react-native';
import { AccessibilityInfo, StyleSheet } from 'react-native';
import { escapeOf } from '../../test/escape-of.ts';
import { render } from '../../test/render.tsx';
import { List, ListItem } from '../ListItem/ListItem.tsx';
import { AlertDialog, type AlertDialogProps } from './AlertDialog.tsx';

const user = userEvent.setup();
const hidden = { includeHiddenElements: true };
const onOpenChange = jest.fn();
const dialog = (props: Partial<AlertDialogProps> = {}) => (
  <AlertDialog open onOpenChange={onOpenChange} title="Delete Class 4B?" description="Its reports are deleted too." confirmLabel="Delete class" onConfirm={() => {}} {...props} />
);
const adult = { audience: 'adult' } as const;

describe('AlertDialog', () => {
  afterEach(() => {
    jest.restoreAllMocks();
    onOpenChange.mockClear();
  });

  it('geri tuşu vazgeçer, dışarısı kapatmaz, kapatma butonu yoktur', async () => {
    const remove = jest.fn();
    const { getByRole, getByTestId, queryByRole } = await render(dialog({ onConfirm: remove }), adult);
    const title = await waitFor(() => getByRole('heading', { name: 'Delete Class 4B?', ...hidden }));
    expect(queryByRole('button', { name: 'Close', ...hidden })).toBeNull();
    await fireEvent(getByTestId('overlay-outside', hidden), 'responderRelease');
    expect(onOpenChange).not.toHaveBeenCalled();
    await fireEvent(escapeOf(title), 'accessibilityEscape');
    expect(onOpenChange.mock.calls).toEqual([[false]]);
    expect(remove).not.toHaveBeenCalled();
  });

  it('okuyucunun imleci başlıkta başlar', async () => {
    const focus = jest.spyOn(AccessibilityInfo, 'sendAccessibilityEvent').mockImplementation(() => {});
    const { container } = await render(dialog(), adult);
    await fireEvent(container.queryAll((node) => node.type === 'Modal')[0]!, 'show');
    await waitFor(() => expect(focus).toHaveBeenCalled());
    expect((focus.mock.lastCall![0] as unknown as { props: { role?: string; children?: unknown } }).props.role).toBe('heading');
  });

  it('okuyucu sırayla başlığı, açıklamayı, silineceklerin her satırını ve butonları okur', async () => {
    const goes = (
      <List label="What is deleted">
        <ListItem title="12 reports" />
        <ListItem title="3 word lists" />
      </List>
    );
    const { container, getByText } = await render(dialog({ children: goes }), adult);
    const order = container.queryAll((node) => node.type === 'Text').map((node) => node.children.join(''));
    expect(order).toEqual(['Delete Class 4B?', 'Its reports are deleted too.', '12 reports', '3 word lists', 'Cancel', 'Delete class']);
    // Satır tek öğedir; okuyucu onda durur.
    for (const title of ['12 reports', '3 word lists']) {
      let row = getByText(title, hidden).parent;
      while (row && row.props.accessible !== true) row = row.parent;
      expect(row).toBeTruthy();
    }
  });

  it('onay işi yapar, kapatır ve geri alınamayan işin anını ister', async () => {
    const remove = jest.fn();
    const { getByRole, play, update } = await render(dialog({ onConfirm: remove }), adult);
    await user.press(getByRole('button', { name: 'Delete class', ...hidden }));
    expect(play.mock.calls).toEqual([['danger']]);
    expect(onOpenChange.mock.calls).toEqual([[false]]);
    // Pencere kapanırken gelen ikinci dokunuş.
    await update(dialog({ onConfirm: remove, open: false }));
    const again = getByRole('button', { name: 'Delete class', ...hidden });
    await user.press(again);
    expect(remove).toHaveBeenCalledTimes(1);
  });

  it('iş sürerken geri tuşu ve butonlar çalışmaz; yapılamazsa açık kalır, okunur ve yeniden denenir', async () => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
    const say = jest.spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions').mockImplementation(() => {});
    let fail = (_reason: Error) => {};
    const remove = jest.fn(() => new Promise<void>((_done, reject) => (fail = reject)));
    const { getByRole, getByText, queryByText } = await render(dialog({ onConfirm: remove }), adult);
    const title = getByRole('heading', { name: 'Delete Class 4B?', ...hidden });
    await user.press(getByRole('button', { name: 'Delete class', ...hidden }));
    const busy = getByRole('button', { name: 'Loading', ...hidden });
    await user.press(busy);
    await user.press(getByRole('button', { name: 'Cancel', ...hidden }));
    await fireEvent(escapeOf(title), 'accessibilityEscape');
    expect(remove).toHaveBeenCalledTimes(1);
    expect(onOpenChange).not.toHaveBeenCalled();
    expect(queryByText('It did not work. Try again.', hidden)).toBeNull();
    await act(async () => fail(new Error('Bağlantı yok')));
    expect(getByText('It did not work. Try again.', hidden)).toBeTruthy();
    expect(say).toHaveBeenLastCalledWith('It did not work. Try again.', { queue: false });
    await user.press(getByRole('button', { name: 'Delete class', ...hidden }));
    expect(remove).toHaveBeenCalledTimes(2);
    await act(async () => fail(new Error('Bağlantı yok')));
    expect(say).toHaveBeenCalledTimes(2);
  });

  it('sığmayan butonlarda vazgeç en altta kalır', async () => {
    const { getByRole } = await render(dialog(), adult);
    const row = getByRole('button', { name: 'Cancel', ...hidden }).parent!;
    expect(StyleSheet.flatten(row.props.style)).toMatchObject({ flexDirection: 'row', flexWrap: 'wrap-reverse' });
  });
});
