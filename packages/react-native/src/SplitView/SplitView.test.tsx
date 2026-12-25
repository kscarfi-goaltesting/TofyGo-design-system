import { fireEvent, userEvent } from '@testing-library/react-native';
import { BackHandler, Platform } from 'react-native';
import { render } from '../../test/render.tsx';
import { Grid } from '../Grid/Grid.tsx';
import { Text } from '../Text/Text.tsx';
import { SplitView } from './SplitView.tsx';

const user = userEvent.setup();
const adult = { audience: 'adult' } as const;
const view = (showDetail: boolean, onBack = () => {}) => (
  <SplitView testID="split" listLabel="Reports" detailLabel="Deniz" showDetail={showDetail} onBack={onBack} list={<Text>All reports</Text>} detail={<Text>Twelve words</Text>} />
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
