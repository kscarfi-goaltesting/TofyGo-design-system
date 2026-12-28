import { act, fireEvent, userEvent, within } from '@testing-library/react-native';
import { Dimensions, StyleSheet } from 'react-native';
import { State } from 'react-native-gesture-handler';
import { fireGestureHandler, getByGestureTestId } from 'react-native-gesture-handler/jest-utils';
import { PrinterIcon, TrashIcon } from '@ds/icons';
import { getTokens } from '@ds/tokens/native';
import { render } from '../../test/render.tsx';
import { ListItem } from '../ListItem/ListItem.tsx';
import { SwipeActions } from './SwipeActions.tsx';

const adult = { audience: 'adult' } as const;
const user = userEvent.setup();
const swipe = (translationX: number, velocityX = 0) =>
  act(async () =>
    fireGestureHandler(getByGestureTestId('swipe'), [{ state: State.BEGAN }, { state: State.ACTIVE, translationX: 0 }, { translationX, velocityX }, { state: State.END, translationX, velocityX }]),
  );
const row = (onPrint: () => void, onDelete: () => void, onOpen = () => {}) => (
  <SwipeActions
    menuLabel="Actions for Deniz"
    actions={[
      { id: 'delete', label: 'Delete', icon: TrashIcon, tone: 'danger', onPress: onDelete },
      { id: 'print', label: 'Print', icon: PrinterIcon, onPress: onPrint },
    ]}
  >
    <ListItem title="Deniz" onPress={onOpen} />
  </SwipeActions>
);
const hidden = { includeHiddenElements: true };

describe('SwipeActions', () => {
  it('yarıyı geçince açılır ve bir kez titrer; iş yapılınca kapanır', async () => {
    const [onPrint, onDelete] = [jest.fn(), jest.fn()];
    const { getAllByLabelText, play } = await render(row(onPrint, onDelete), adult);
    await swipe(-140);
    expect(play.mock.calls).toEqual([['step']]);
    // Silme en dıştadır, verildiği sıraya bakılmaz.
    const [print] = getAllByLabelText('Print', hidden);
    await fireEvent.press(print!);
    expect(onPrint).toHaveBeenCalledTimes(1);
    expect(onDelete).not.toHaveBeenCalled();
  });

  it('büyük yazıda iş genişler, satır ölçülen yer kadar açılır', async () => {
    jest.spyOn(Dimensions, 'get').mockReturnValue({ width: 360, height: 780, scale: 3, fontScale: 2 });
    const { getAllByLabelText, play } = await render(row(jest.fn(), jest.fn()), adult);
    const [print] = getAllByLabelText('Print', hidden);
    expect(StyleSheet.flatten(print!.props.style)).toMatchObject({ minWidth: 80, maxWidth: 160 });
    let box = print!.parent!;
    while (!box.props.onLayout) box = box.parent!;
    await fireEvent(box, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 320, height: 72 } } });
    // Yarısı 160: dar yazıda satırı açan 140 burada yetmez.
    await swipe(-140);
    expect(play).not.toHaveBeenCalled();
    jest.restoreAllMocks();
  });

  it('az kayan satır geri döner, titremez', async () => {
    const { play } = await render(row(jest.fn(), jest.fn()), adult);
    await swipe(-60);
    expect(play).not.toHaveBeenCalled();
  });

  it('odak halkası satırın içinde çizilir: satır kabının kenarında kesilir', async () => {
    const { getAllByRole } = await render(row(jest.fn(), jest.fn()), adult);
    const { focus } = getTokens().lineWidth;
    // Satırın kendisi ve üç nokta.
    for (const index of [0, 1]) {
      await fireEvent(getAllByRole('button')[index]!, 'focus', {});
      expect(getAllByRole('button')[index]).toHaveStyle({ outlineWidth: focus, outlineOffset: -focus });
    }
  });

  it('aynı işler görünen menüdedir', async () => {
    const onDelete = jest.fn();
    const { getByRole, findByText } = await render(row(jest.fn(), onDelete), adult);
    await user.press(getByRole('button', { name: 'Actions for Deniz' }));
    const menu = await findByText('Delete');
    expect(menu).toBeTruthy();
    await user.press(menu);
    expect(onDelete).toHaveBeenCalledTimes(1);
  });

  it('basılan satır işleri okuyucuya kendi eylemleri olarak verir', async () => {
    const onPrint = jest.fn();
    const { getByRole } = await render(row(onPrint, jest.fn()), adult);
    const item = getByRole('button', { name: 'Deniz' });
    expect(item.props.accessibilityActions).toEqual([
      { name: 'print', label: 'Print' },
      { name: 'delete', label: 'Delete' },
    ]);
    await fireEvent(item, 'accessibilityAction', { nativeEvent: { actionName: 'print' } });
    expect(onPrint).toHaveBeenCalledTimes(1);
    expect(within(item).queryByText('Delete')).toBeNull();
  });
});
