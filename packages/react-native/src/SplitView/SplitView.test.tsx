import { fireEvent, userEvent } from '@testing-library/react-native';
import type { ComponentProps } from 'react';
import { BackHandler, Platform, type HostInstance } from 'react-native';
import { getTokens } from '@ds/tokens/native';
import { render } from '../../test/render.tsx';
import { Grid } from '../Grid/Grid.tsx';
import { PressedPartContext, RevealContext } from '../internal/screen.ts';
import { Text } from '../Text/Text.tsx';
import { SplitView } from './SplitView.tsx';

const user = userEvent.setup();
const adult = { audience: 'adult' } as const;
const view = (showDetail: boolean, onBack = () => {}) => (
  <SplitView testID="split" listLabel="Reports" detailLabel="Deniz" showDetail={showDetail} onBack={onBack} list={<Text>All reports</Text>} detail={<Text>Twelve words</Text>} />
);
const InScreen = ({ reveal, pressed, open }: { reveal: () => void; pressed: ComponentProps<typeof PressedPartContext>['value']; open: boolean }) => (
  <RevealContext value={reveal}>
    <PressedPartContext value={pressed}>
      <SplitView testID="split" listLabel="Reports" detailLabel="Deniz" showDetail={open} onBack={() => {}} list={<Text testID="row">All reports</Text>} detail={<Text>Twelve words</Text>} />
    </PressedPartContext>
  </RevealContext>
);
const measure = (width: number) => ({ nativeEvent: { layout: { x: 0, y: 0, width, height: 600 } } });

describe('SplitView', () => {
  it('dar kapta yalnızca biri görünür, geri butonu listeye döner', async () => {
    const onBack = jest.fn();
    const { getByText, queryByText, getByRole, getByTestId, update } = await render(view(false, onBack), adult);
    await fireEvent(getByTestId('split'), 'layout', measure(390));
    expect(getByText('All reports')).toBeVisible();
    expect(queryByText('Twelve words')).toBeNull();
    await update(view(true, onBack));
    expect(queryByText('All reports')).toBeNull();
    await user.press(getByRole('button', { name: 'Back to Reports' }));
    expect(onBack).toHaveBeenCalledTimes(1);
  });

  it('geniş kapta ikisi yan yanadır, geri butonu yoktur', async () => {
    const { getByText, queryByRole, getByTestId } = await render(view(true), adult);
    await fireEvent(getByTestId('split'), 'layout', measure(1024));
    expect(getByText('All reports')).toBeVisible();
    expect(getByText('Twelve words')).toBeVisible();
    expect(queryByRole('button', { name: 'Back to Reports' })).toBeNull();
  });

  it('kaydırılmış listeden açılan ayrıntı başından görünür; dönünce liste basılan satırdadır', async () => {
    const reveal = jest.fn();
    const row = { current: null as null | { box: HostInstance | null } };
    const { getByTestId, update } = await render(<InScreen reveal={reveal} pressed={row} open={false} />, adult);
    await fireEvent(getByTestId('split'), 'layout', measure(390));
    row.current = { box: getByTestId('row') as never };
    await update(<InScreen reveal={reveal} pressed={row} open />);
    expect(reveal).toHaveBeenLastCalledWith(expect.anything(), 'start', getTokens({ theme: 'light' }).space.md);
    await update(<InScreen reveal={reveal} pressed={row} open={false} />);
    expect(reveal).toHaveBeenLastCalledWith(row.current.box, 'middle');
    // Yan yana duranda kimse yer değiştirmez.
    reveal.mockClear();
    await fireEvent(getByTestId('split'), 'layout', measure(1024));
    await update(<InScreen reveal={reveal} pressed={row} open />);
    expect(reveal).not.toHaveBeenCalled();
  });

  it('ızgara gözünü doldurur, içindekinin eninde kalmaz', async () => {
    const { getByTestId } = await render(<Grid>{view(true)}</Grid>, adult);
    expect(getByTestId('split')).toHaveStyle({ flex: 1, minWidth: 0 });
  });

  it('Android geri tuşu ayrıntıdan listeye döner, listedeyken karışmaz', async () => {
    const onBack = jest.fn();
    const platform = jest.replaceProperty(Platform, 'OS', 'android');
    const listen = jest.spyOn(BackHandler, 'addEventListener');
    const { getByTestId, update } = await render(view(false, onBack), adult);
    await fireEvent(getByTestId('split'), 'layout', measure(390));
    expect(listen).not.toHaveBeenCalled();
    await update(view(true, onBack));
    expect(listen.mock.calls.at(-1)![1]({} as never)).toBe(true);
    expect(onBack).toHaveBeenCalledTimes(1);
    listen.mockRestore();
    platform.restore();
  });
});
