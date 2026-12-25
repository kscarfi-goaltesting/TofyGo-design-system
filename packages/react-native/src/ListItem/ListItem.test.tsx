import { fireEvent, userEvent } from '@testing-library/react-native';
import { listItemSizes } from '@ds/core';
import { ListenIcon } from '@ds/icons';
import { Dimensions, StyleSheet, View, type ViewStyle } from 'react-native';
import { render } from '../../test/render.tsx';
import { Timestamp } from '../Timestamp/Timestamp.tsx';
import { List, ListItem } from './ListItem.tsx';

const user = userEvent.setup();
const noop = () => {};
type Host = Parameters<typeof fireEvent>[0];

describe('ListItem', () => {
  afterEach(() => jest.restoreAllMocks());

  it('satırın tamamı tek öğedir: adı, açıklaması ve sondaki bilgi birlikte okunur', async () => {
    const onPress = jest.fn();
    const { getByRole, play } = await render(
      <List label="Settings">
        <ListItem title="Language" description="Buttons and menus" trailing="English" icon={ListenIcon} onPress={onPress} />
      </List>,
    );
    await user.press(getByRole('button', { name: 'Language Buttons and menus English' }));
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(play).toHaveBeenCalledWith('tap');
  });

  it('açıklamaya konan zaman açıklamanın boyunda ve rengindedir, satırla birlikte okunur', async () => {
    const { getByTestId, getByRole } = await render(<ListItem title="Deniz" description={<Timestamp value={new Date(2020, 0, 5, 9)} testID="when" />} onPress={noop} />);
    expect(StyleSheet.flatten(getByTestId('when').props.style)).toEqual({});
    expect(getByRole('button', { name: /^Deniz .*2020$/ })).toBeOnTheScreen();
  });

  it('seçim söylenir ve seçim sesi ister', async () => {
    const { getByRole, play, update } = await render(<ListItem title="Memory Game" selected={false} onPress={noop} />);
    expect(getByRole('button')).not.toBeSelected();
    await user.press(getByRole('button'));
    expect(play).toHaveBeenCalledWith('select');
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

  it('seçili satır basılıyken kenarı kaybolmaz: basılı ton kenarın içinde durur', async () => {
    const { getByRole } = await render(<ListItem title="Memory Game" selected onPress={noop} />);
    const [tone, chosen] = getByRole('button').children as { props: object }[];
    const flat = ({ props }: { props: object }) => StyleSheet.flatten((props as { style: ViewStyle }).style) as ViewStyle;
    expect(flat(tone!).top).toBe(flat(chosen!).borderWidth);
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

  it('boylar 40, 48 ve 56 px, boy verilmezse kitle belirler', async () => {
    const rows = (
      <List>
        {listItemSizes.map((size) => (
          <ListItem key={size} size={size} title="Go" testID={size} />
        ))}
        <ListItem title="Go" testID="none" />
      </List>
    );
    const heights = (screen: Awaited<ReturnType<typeof render>>) => [...listItemSizes, 'none'].map((id) => (StyleSheet.flatten(screen.getByTestId(id).props.style) as { minHeight: number }).minHeight);
    const child = await render(rows);
    expect(heights(child)).toEqual([40, 48, 56, 56]);
    await child.unmount();
    expect(heights(await render(rows, { audience: 'adult' }))).toEqual([40, 48, 56, 48]);
  });

  it.each([
    ['sığan', 1],
    ['iki kat büyüyüp sığmayan', 2],
  ])('ikonun yanına %s kelime bölünmez: sığmazsa yazı ikonun altına iner', async (_, fontScale) => {
    jest.spyOn(Dimensions, 'get').mockReturnValue({ width: 390, height: 844, scale: 3, fontScale });
    const { getByRole } = await render(<ListItem title="Değerlendirmeler" icon={ListenIcon} onPress={noop} />);
    const row = () => StyleSheet.flatten(getByRole('button').props.style as ViewStyle);
    const main = () => getByRole('button').children.at(-1) as Host;
    // Yerleşmemiş satırın eni sıfırdır, dar sayılmaz.
    for (const width of [0, 280]) await fireEvent(main(), 'layout', { nativeEvent: { layout: { width } } });
    if (fontScale === 1) return expect(row().flexWrap).toBeUndefined();
    expect(row().flexWrap).toBe('wrap');
    // Yoga'nın karşılaştırdığı en, kelimenin ve okun enidir; satırdan geniş olamaz.
    const style = StyleSheet.flatten(main().props.style as ViewStyle);
    expect(style).toMatchObject({ flexShrink: 0, maxWidth: '100%' });
    expect(style.width).toBeGreaterThan(280);
  });

  it('basılan satır en az 48 px yüksek: aralıksız dizide de komşuya basılmaz', async () => {
    const { getByTestId } = await render(<ListItem size="sm" title="Go" testID="row" onPress={noop} />);
    expect(getByTestId('row')).toHaveStyle({ minHeight: 48 });
  });
});
