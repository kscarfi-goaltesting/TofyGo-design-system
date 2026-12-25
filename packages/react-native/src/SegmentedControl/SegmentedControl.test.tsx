import { StyleSheet } from 'react-native';
import { fireEvent, userEvent } from '@testing-library/react-native';
import { BookIcon } from '@ds/icons';
import { render } from '../../test/render.tsx';
import { SegmentedControl } from './SegmentedControl.tsx';

type Host = Parameters<typeof fireEvent>[0];
const user = userEvent.setup();
const levels = [
  { value: 'easy', label: 'Easy' },
  { value: 'medium', label: 'Medium' },
  { value: 'hard', label: 'Hard' },
];

describe('SegmentedControl', () => {
  it('açık olan ilk seçenek seçilidir', async () => {
    const { getByRole } = await render(<SegmentedControl label="Level" options={levels} />);
    expect(getByRole('radio', { name: 'Easy' })).toBeChecked();
  });

  it('dokununca değişir, seçiliye dokunmak bir şey yapmaz', async () => {
    const onChange = jest.fn();
    const { getByRole, play } = await render(<SegmentedControl label="Level" options={levels} onChange={onChange} />);
    await user.press(getByRole('radio', { name: 'Easy' }));
    expect(onChange).not.toHaveBeenCalled();
    expect(play).not.toHaveBeenCalled();
    await user.press(getByRole('radio', { name: 'Hard' }));
    expect(getByRole('radio', { name: 'Hard' })).toBeChecked();
    expect(onChange.mock.calls).toEqual([['hard']]);
    expect(play.mock.calls).toEqual([['select']]);
  });

  it('denetimli kullanımda değeri ekran belirler', async () => {
    const { getByRole, update } = await render(<SegmentedControl label="Level" options={levels} value="easy" />);
    await user.press(getByRole('radio', { name: 'Hard' }));
    expect(getByRole('radio', { name: 'Easy' })).toBeChecked();
    await update(<SegmentedControl label="Level" options={levels} value="hard" />);
    expect(getByRole('radio', { name: 'Hard' })).toBeChecked();
  });

  it('kapalı seçenek seçilmez', async () => {
    const onChange = jest.fn();
    const { getByRole } = await render(<SegmentedControl label="Level" options={levels.map((level) => ({ ...level, disabled: level.value === 'hard' }))} onChange={onChange} />);
    expect(getByRole('radio', { name: 'Hard' })).toBeDisabled();
    await user.press(getByRole('radio', { name: 'Hard' }));
    expect(onChange).not.toHaveBeenCalled();
  });

  it('tam genişlikte sığan parçalar eşittir, sığmayanlar kendi eni kadar yer isteyip alt satıra iner', async () => {
    const { getByText, getByTestId } = await render(<SegmentedControl testID="track" label="Level" options={levels} fullWidth />);
    const bases = () => (getByTestId('track').children.slice(-levels.length) as Host[]).map(({ props }): number => StyleSheet.flatten(props.style).width);
    const measure = async (name: string, width: number) => fireEvent(getByText(name), 'layout', { nativeEvent: { layout: { x: 0, y: 0, width, height: 22 } } });
    for (const { label } of levels) await measure(label, 90);
    await fireEvent(getByTestId('track'), 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 400, height: 48 } } });
    expect(bases()).toEqual([0, 0, 0]);
    // Telefon ilk düzenden sonra değişen `flexBasis` değerini okumaz: pay hep `width` ile verilir.
    expect((getByTestId('track').children.slice(-levels.length) as Host[]).every(({ props }) => StyleSheet.flatten(props.style).flexBasis === undefined)).toBe(true);
    // Tabanların toplamı oluktan büyük olmalıdır: Yoga satırı ancak o zaman bölünmüş sayar.
    await fireEvent(getByTestId('track'), 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 280, height: 48 } } });
    expect(new Set(bases()).size).toBe(1);
    expect(bases().reduce((sum, base) => sum + base)).toBeGreaterThan(280);
  });

  it('yer varsa ikonlar görünür', async () => {
    const { container, getByText, getByTestId } = await render(<SegmentedControl testID="track" shape="rounded" label="Practice" options={levels.map((level) => ({ ...level, icon: BookIcon }))} />);
    const resize = (host: Host, width: number) => fireEvent(host, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width, height: 48 } } });
    for (const { label } of levels) await resize(getByText(label), 60);
    await resize(getByTestId('track'), 400);
    expect(container.queryAll((node) => node.type === 'RNSVGSvgView')).toHaveLength(3);
  });

  it('sığmayınca ikonlar gider, yazının iki yanı ezilmez', async () => {
    const { container, getByText, getByTestId, getByRole } = await render(<SegmentedControl testID="track" shape="rounded" label="Practice" options={levels.map((level) => ({ ...level, icon: BookIcon }))} />);
    const resize = (host: Host, width: number) => fireEvent(host, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width, height: 48 } } });
    for (const { label } of levels) await resize(getByText(label), 60);
    await resize(getByTestId('track'), 320);
    expect(container.queryAll((node) => node.type === 'RNSVGSvgView')).toHaveLength(0);
    expect(StyleSheet.flatten(getByRole('radio', { name: 'Medium' }).props.style)).toMatchObject({ paddingHorizontal: 16 });
  });
});
