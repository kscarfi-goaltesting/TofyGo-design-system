import { StyleSheet } from 'react-native';
import { fireEvent, userEvent } from '@testing-library/react-native';
import { BookIcon } from '@ds/icons';
import { getTokens } from '@ds/tokens/native';
import { render } from '../../test/render.tsx';
import { giveRoom } from '../../test/room.ts';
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
    const { container, getByText, getByTestId } = await render(<SegmentedControl testID="track" label="Level" options={levels} fullWidth />);
    const bases = () => (getByTestId('track').children.slice(-levels.length) as Host[]).map(({ props }): number => StyleSheet.flatten(props.style).width);
    const measure = async (name: string, width: number) => fireEvent(getByText(name), 'layout', { nativeEvent: { layout: { x: 0, y: 0, width, height: 22 } } });
    for (const { label } of levels) await measure(label, 90);
    await giveRoom(container, 400);
    expect(bases()).toEqual([0, 0, 0]);
    // Telefon ilk düzenden sonra değişen `flexBasis` değerini okumaz: pay hep `width` ile verilir.
    expect((getByTestId('track').children.slice(-levels.length) as Host[]).every(({ props }) => StyleSheet.flatten(props.style).flexBasis === undefined)).toBe(true);
    // Tabanların toplamı oluktan büyük olmalıdır: Yoga satırı ancak o zaman bölünmüş sayar.
    await giveRoom(container, 280);
    expect(new Set(bases()).size).toBe(1);
    expect(bases().reduce((sum, base) => sum + base)).toBeGreaterThan(280);
  });

  it('yer varsa ikonlar görünür', async () => {
    const { container, getByText } = await render(<SegmentedControl shape="rounded" label="Practice" options={levels.map((level) => ({ ...level, icon: BookIcon }))} />);
    const resize = (host: Host, width: number) => fireEvent(host, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width, height: 48 } } });
    for (const { label } of levels) await resize(getByText(label), 60);
    await giveRoom(container, 400);
    expect(container.queryAll((node) => node.type === 'RNSVGSvgView')).toHaveLength(3);
  });

  it('kap içeriği kadar daralmışsa da ikonlar yerinde kalır', async () => {
    const { container, getByText } = await render(<SegmentedControl shape="rounded" label="Practice" options={levels.map((level) => ({ ...level, icon: BookIcon }))} />);
    const resize = (host: Host, width: number) => fireEvent(host, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width, height: 48 } } });
    const { size, segmentedControl } = getTokens({ theme: 'light', audience: 'child', contrast: 'normal' });
    for (const { label } of levels) await resize(getByText(label), 60.4);
    const content = 60.4 + size.icon.sm + segmentedControl.gap + 2 * segmentedControl.padding.md;
    await giveRoom(container, Math.floor(levels.length * content + 2 * segmentedControl.inset));
    expect(container.queryAll((node) => node.type === 'RNSVGSvgView')).toHaveLength(3);
  });

  it('yan boşluğu daralan parçalar kabın enini bölüşür, dizi kısalmaz', async () => {
    const { container, getByText, getByTestId, getByRole } = await render(<SegmentedControl testID="track" shape="rounded" size="xl" label="Level" options={levels} />);
    for (const { label } of levels) await fireEvent(getByText(label), 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 60, height: 24 } } });
    const grows = () => (getByTestId('track').children.slice(-levels.length) as Host[]).map(({ props }) => StyleSheet.flatten(props.style).flexGrow);
    await giveRoom(container, 400);
    expect(getByTestId('track')).toHaveStyle({ alignSelf: 'flex-start' });
    expect(grows()).toEqual([undefined, undefined, undefined]);
    await giveRoom(container, 300);
    expect(getByRole('radio', { name: 'Medium' })).toHaveStyle({ paddingHorizontal: 12 });
    expect(getByTestId('track')).toHaveStyle({ alignSelf: 'stretch' });
    expect(grows()).toEqual([1, 1, 1]);
  });

  it('en küçük boyun kendi payı da dardır; yeri varken kabını doldurmaz', async () => {
    const { container, getByText, getByTestId } = await render(<SegmentedControl testID="track" size="xs" label="Level" options={levels} />, { audience: 'adult' });
    for (const { label } of levels) await fireEvent(getByText(label), 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 50, height: 18 } } });
    await giveRoom(container, 400);
    expect(getByTestId('track')).toHaveStyle({ alignSelf: 'flex-start' });
  });

  it('sığmayınca ikonlar gider, yazının iki yanı ezilmez', async () => {
    const { container, getByText, getByRole } = await render(<SegmentedControl shape="rounded" label="Practice" options={levels.map((level) => ({ ...level, icon: BookIcon }))} />);
    const resize = (host: Host, width: number) => fireEvent(host, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width, height: 48 } } });
    for (const { label } of levels) await resize(getByText(label), 60);
    await giveRoom(container, 320);
    expect(container.queryAll((node) => node.type === 'RNSVGSvgView')).toHaveLength(0);
    expect(StyleSheet.flatten(getByRole('radio', { name: 'Medium' }).props.style)).toMatchObject({ paddingHorizontal: 16 });
  });

  it('tek satıra sığdığı ölçülen dizi ve yazısı onda bir piksel için bölünmez, sığmayan bölünür', async () => {
    const { container, getByText, getByTestId } = await render(<SegmentedControl testID="track" shape="rounded" label="Practice" options={levels} />);
    for (const { label } of levels) await fireEvent(getByText(label), 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 60.4, height: 24 } } });
    await giveRoom(container, 320);
    expect(getByTestId('track')).toHaveStyle({ flexWrap: 'nowrap' });
    expect(getByText('Medium')).toHaveStyle({ flexShrink: 0 });
    await giveRoom(container, 180);
    expect(getByTestId('track')).toHaveStyle({ flexWrap: 'wrap' });
    expect(getByText('Medium')).toHaveStyle({ flexShrink: 1 });
  });
});
