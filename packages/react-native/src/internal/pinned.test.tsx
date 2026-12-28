import { act, fireEvent } from '@testing-library/react-native';
import { Dimensions, ScrollView, View, type HostInstance } from 'react-native';
import { getAnimatedStyle, makeMutable, type SharedValue } from 'react-native-reanimated';
import type { ComponentProps } from 'react';
import type { TestInstance } from 'test-renderer';
import { render } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { PageHeader } from '../PageHeader/PageHeader.tsx';
import { SafeAreaScreen } from '../SafeAreaScreen/SafeAreaScreen.tsx';
import { Table } from '../Table/Table.tsx';
import { PinboardContext } from './pinned.tsx';

const adult = { audience: 'adult' } as const;
const rows = [
  { id: '1', name: 'Ada' },
  { id: '2', name: 'Bora' },
];
const table = <Table caption="Children" stickyHeader testID="table" columns={[{ id: 'name', header: 'Child', cell: (row) => row.name, primary: true }]} rows={rows} rowId={(row) => row.id} rowLabel={(row) => row.name} />;
const header = <PageHeader sticky testID="header" title="Class 4B" description="28 children" note="3 children picked" action={<Button size="md">Give a task</Button>} />;
/** Şeridin sayfadaki yeri 32, tablonunki 200 px. */
const places: Record<string, number> = { header: 32, table: 200 };

type Board = NonNullable<ComponentProps<typeof PinboardContext>['value']>;
/** Kayan ekranın yerine geçer: testte kaydırma arayüz iş parçacığından gelmez. */
function board(height = 800): Board & { offset: SharedValue<number> } {
  return {
    offset: makeMutable(0),
    seen: makeMutable(height),
    covers: { strip: makeMutable(0), head: makeMutable(0) },
    placeOf: (part, then) => then(places[(part as unknown as { props: { testID?: string } } | null)?.props.testID ?? 'table'] ?? 200),
    join: () => () => {},
    turn: 0,
    own: { current: false },
  };
}
const pushOf = (item: TestInstance) => {
  // Tip kaynağı `void` der ama işlev stili döndürür.
  const { transform = [] } = (getAnimatedStyle as unknown as (node: TestInstance) => { transform?: { translateY?: number }[] })(item);
  return transform[0]?.translateY ?? 0;
};
const layout = (width: number, height: number) => ({ nativeEvent: { layout: { x: 0, y: 0, width, height } } });
const hidden = { includeHiddenElements: true };

describe('üste yapışan parçalar', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
  });
  const scroll = (to: Board, y: number) =>
    act(() => {
      to.offset.set(y);
      jest.advanceTimersByTime(400);
    });
  const show = async (to: Board) => {
    const screen = await render(
      <PinboardContext value={to}>
        {header}
        {table}
      </PinboardContext>,
      adult,
    );
    await fireEvent(screen.getByTestId('table'), 'layout', layout(900, 2000));
    await fireEvent(screen.getByLabelText('Children'), 'layout', layout(900, 1624));
    await fireEvent(screen.getByTestId('head'), 'layout', layout(900, 56));
    await scroll(to, 0);
    return { ...screen, head: () => pushOf(screen.getByTestId('head')), strip: () => pushOf(screen.getByTestId('header')) };
  };

  it('ekran kayınca şerit yerinde kalır, sütun adları onun hemen altına yapışır, tabloyla birlikte gider', async () => {
    jest.spyOn(Dimensions, 'get').mockReturnValue({ width: 1280, height: 800, scale: 2, fontScale: 1 });
    const to = board();
    const { head, strip, getByTestId } = await show(to);
    expect([strip(), head()]).toEqual([0, 0]);
    expect(getByTestId('strip', hidden)).toHaveStyle({ height: 64, top: -8 });
    await scroll(to, 100);
    // Şeridin başı ekranın 8 px altında, sütun adları 64 px altındadır.
    expect([strip(), head()]).toEqual([100 + 8 - places.header!, 0]);
    await scroll(to, 700);
    expect([strip(), head()]).toEqual([700 + 8 - places.header!, 700 + 64 - places.table!]);
    // Tablo biterken sütun adları son satırın altında kalmaz.
    await scroll(to, 5000);
    expect(head()).toBe(1624 - 56);
  });

  it('iş başlığın altına inince başlık yapışmaz, sütun adları ekranın başına yapışır', async () => {
    jest.spyOn(Dimensions, 'get').mockReturnValue({ width: 390, height: 800, scale: 2, fontScale: 1 });
    const to = board();
    const { head, strip, getByTestId, queryByTestId } = await show(to);
    await fireEvent(getByTestId('action'), 'layout', { nativeEvent: { layout: { x: 0, y: 84, width: 200, height: 36 } } });
    await scroll(to, 700);
    expect([strip(), head()]).toEqual([0, 700 - places.table!]);
    expect(queryByTestId('strip', hidden)).toBeNull();
    // Yer açılınca iş başlığın yanına döner, şerit yeniden yapışır.
    await fireEvent(getByTestId('action'), 'layout', { nativeEvent: { layout: { x: 180, y: 6, width: 200, height: 36 } } });
    await scroll(to, 701);
    expect(strip()).toBe(701 + 8 - places.header!);
  });

  it('yapışınca açıklama gider, `note` gelir', async () => {
    jest.spyOn(Dimensions, 'get').mockReturnValue({ width: 1280, height: 800, scale: 2, fontScale: 1 });
    const to = board();
    const { getByText } = await show(to);
    const shown = (text: string) => {
      let box = getByText(text, hidden);
      while ((getAnimatedStyle as unknown as (node: TestInstance) => { opacity?: number })(box).opacity === undefined) box = box.parent!;
      return (getAnimatedStyle as unknown as (node: TestInstance) => { opacity: number })(box).opacity;
    };
    expect([shown('28 children'), shown('3 children picked')]).toEqual([1, 0]);
    await scroll(to, 400);
    expect([shown('28 children'), shown('3 children picked')]).toEqual([0, 1]);
  });

  it('kısa ekranda, yapışanlar ekranın üçte birini geçince ve kaymayan yerde hiçbiri yapışmaz', async () => {
    const size = jest.spyOn(Dimensions, 'get').mockReturnValue({ width: 1280, height: 590, scale: 2, fontScale: 1 });
    const short = board(590);
    const first = await show(short);
    await scroll(short, 700);
    expect([first.strip(), first.head()]).toEqual([0, 0]);
    expect(first.queryByTestId('strip', hidden)).toBeNull();
    await first.unmount();
    size.mockReturnValue({ width: 1280, height: 800, scale: 2, fontScale: 1 });
    // Ekran uzun, ama kayan yer kısa: 64 + 56 px, 340 px'in üçte birinden çoktur.
    const small = board(340);
    const second = await show(small);
    await scroll(small, 700);
    expect([second.strip(), second.head()]).toEqual([0, 0]);
    await second.unmount();
    const { queryByTestId } = await render(header, adult);
    expect(queryByTestId('strip', hidden)).toBeNull();
  });

  it('klavyeyle gelinen satır yapışan parçaların altından çıkar; onların kendi butonu ekranı kaydırmaz', async () => {
    jest.spyOn(Dimensions, 'get').mockReturnValue({ width: 1280, height: 800, scale: 2, fontScale: 1 });
    type Box = { scrollTo: (to: object) => void; measureInWindow: (done: (x: number, y: number) => void) => void };
    const scrollTo = jest.spyOn(ScrollView.prototype as unknown as Box, 'scrollTo').mockImplementation(() => {});
    jest.spyOn(ScrollView.prototype as unknown as Box, 'measureInWindow').mockImplementation((done) => done(0, 20));
    const { getByTestId, getByRole } = await render(
      <SafeAreaScreen scroll>
        {header}
        {table}
        <View testID="row" />
      </SafeAreaScreen>,
      adult,
    );
    await fireEvent(getByTestId('table'), 'layout', layout(900, 2000));
    let box = getByTestId('row');
    while (!box.props.contentContainerStyle) box = box.parent!;
    await fireEvent.scroll(box, { nativeEvent: { contentOffset: { x: 0, y: 500 }, contentSize: { width: 900, height: 4000 }, layoutMeasurement: { width: 900, height: 800 } } });
    /** Satırın pencerede başladığı yer. */
    const focus = (top: number) => fireEvent(box, 'focus', { target: { measureInWindow: (done: (x: number, y: number) => void) => done(0, top) } as Partial<HostInstance>, currentTarget: box });
    // Ekran 20'den başlar, 64 + 56 px örtülüdür; halkaya da 7 px kalır.
    await focus(147);
    expect(scrollTo).not.toHaveBeenCalled();
    await focus(100);
    expect(scrollTo).toHaveBeenLastCalledWith({ y: 500 - 47, animated: false });
    scrollTo.mockClear();
    await fireEvent(getByRole('button', { name: 'Give a task' }), 'focus');
    expect(scrollTo).not.toHaveBeenCalled();
  });
});
