import { act, fireEvent, userEvent } from '@testing-library/react-native';
import { FlatList, StyleSheet, Text, type ViewStyle } from 'react-native';
import { getTokens } from '@ds/tokens/native';
import { render } from '../../test/render.tsx';
import { styleOf } from '../../test/style-of.ts';
import { Card } from '../Card/Card.tsx';
import { SafeAreaScreen } from '../SafeAreaScreen/SafeAreaScreen.tsx';
import { Carousel } from './Carousel.tsx';

const items = ['Istanbul', 'London', 'Tokyo', 'Cairo'].map((city) => ({ id: city, label: city, content: <Text>{city}</Text> }));
const hidden = { includeHiddenElements: true };
const measure = { nativeEvent: { layout: { x: 0, y: 0, width: 340, height: 200 } } };

describe('Carousel', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it('butonlar tek kart geçirir, sonda durur', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
    const onChange = jest.fn();
    const { getByRole, getByTestId } = await render(<Carousel testID="cities" label="Cities" items={items} defaultValue={2} onChange={onChange} />);
    await fireEvent(getByTestId('cities').children[0] as never, 'layout', measure);
    await user.press(getByRole('button', { name: 'Next' }));
    expect(onChange).toHaveBeenCalledWith(3);
    expect(getByRole('button', { name: 'Next' })).toBeDisabled();
    await user.press(getByRole('button', { name: 'Previous' }));
    expect(onChange).toHaveBeenLastCalledWith(2);
  });

  it('öndeki kart okunur, öbürleri gizlidir; kaydırma durunca bildirilir', async () => {
    const onChange = jest.fn();
    const { getByTestId, getByText, queryByText } = await render(<Carousel testID="cities" label="Cities" items={items} onChange={onChange} />);
    await fireEvent(getByTestId('cities').children[0] as never, 'layout', measure);
    expect(getByText('Istanbul')).toBeTruthy();
    expect(queryByText('London')).toBeNull();
    await fireEvent.scroll(getByText('London', hidden), { nativeEvent: { contentOffset: { x: 316, y: 0 }, contentSize: { width: 1300, height: 200 }, layoutMeasurement: { width: 340, height: 200 } } });
    expect(onChange).not.toHaveBeenCalled();
    await act(async () => jest.advanceTimersByTime(200));
    expect(onChange).toHaveBeenCalledWith(1);
    expect(getByText('London')).toBeTruthy();
  });

  it('liste kartlarıyla doğar ve seçili kartta açılır; kartlar büyüyünce kart yeniden yerine konur', async () => {
    const scroll = jest.spyOn(FlatList.prototype, 'scrollToOffset');
    const { getByTestId } = await render(<Carousel testID="cities" label="Cities" items={items} defaultValue={3} />);
    const box = () => getByTestId('cities').children[0] as { children: unknown[] };
    // Android boş listeye verilen kaydırma emrini yutar: genişlik ölçülmeden liste de yoktur.
    expect(box().children).toHaveLength(0);
    await fireEvent(box() as never, 'layout', measure);
    const place = { offset: expect.any(Number), animated: false };
    expect(scroll.mock.calls).toEqual([[place]]);
    // Emir yerine varmadıysa kaydırma haberi gelmez. Kartlara yer açılınca bir daha, yine kaymadan konur.
    await fireEvent(box().children[0] as never, 'contentSizeChange', 5000, 200);
    expect(scroll.mock.calls).toEqual([[place], [place]]);
    scroll.mockRestore();
  });

  it('geniş kapta sona kaydırılınca son karta gelinir', async () => {
    const onChange = jest.fn();
    const { getByTestId, getByText, getByRole } = await render(<Carousel testID="cities" label="Cities" items={items} onChange={onChange} />);
    // 950 px'te iki kart sığar, kart 336 px'te bir gelir. Son durak üçüncü karttır ama kaydırma 378 px'te biter.
    const layout = { x: 0, y: 0, width: 950, height: 200 };
    await fireEvent(getByTestId('cities').children[0] as never, 'layout', { nativeEvent: { layout } });
    await fireEvent.scroll(getByText('Cairo', hidden), { nativeEvent: { contentOffset: { x: 378, y: 0 }, contentSize: { width: 1328, height: 200 }, layoutMeasurement: { width: 950, height: 200 } } });
    await act(async () => jest.advanceTimersByTime(200));
    expect(onChange).toHaveBeenCalledWith(2);
    expect(getByRole('button', { name: 'Next' })).toBeDisabled();
  });

  it('kesilen kartın yarısı görünür; hepsi sığıyorsa hepsi açıktır, buton kalmaz', async () => {
    const { getByTestId, getByText, queryByRole } = await render(<Carousel testID="cities" label="Cities" items={items} />);
    const box = () => getByTestId('cities').children[0] as never;
    const lay = (width: number) => fireEvent(box(), 'layout', { nativeEvent: { layout: { x: 0, y: 0, width, height: 200 } } });
    const slide = () => styleOf(getByText('Tokyo', hidden).parent as never).width;
    await lay(680);
    expect(slide()).toBe(259);
    await lay(1216);
    expect(slide()).toBe(292);
    expect(getByText('Cairo')).toBeTruthy();
    expect(queryByRole('button', { name: 'Next' })).toBeNull();
  });

  it('ekranın içinde kart ekranın kenarında kesilir; kartın içinde yalnızca odak payı kadar taşar', async () => {
    const { carousel, safeAreaScreen } = getTokens();
    const inset = async (testID: string) => {
      const box = getByTestId(testID).children[0] as Parameters<typeof fireEvent>[0];
      await fireEvent(box, 'layout', measure);
      const scroller = box.children[0] as typeof box;
      const paddingHorizontal = StyleSheet.flatten(scroller.props.contentContainerStyle as ViewStyle)?.paddingHorizontal;
      expect(styleOf(scroller).marginHorizontal).toBe(-Number(paddingHorizontal));
      return paddingHorizontal;
    };
    const { getByTestId } = await render(
      <SafeAreaScreen width="wide" scroll>
        <Carousel testID="screen" label="Cities" items={items} />
        <Card>
          <Carousel testID="card" label="Cities" items={items} />
        </Card>
      </SafeAreaScreen>,
    );
    expect(await inset('screen')).toBe(safeAreaScreen.padding.wide);
    expect(await inset('card')).toBe(carousel.bleed);
  });

  it('klavye odağının halkası kartların üstünde durur', async () => {
    const { getByTestId } = await render(<Carousel testID="cities" label="Cities" items={items} />);
    const box = getByTestId('cities').children[0] as Parameters<typeof fireEvent>[0];
    await fireEvent(box, 'layout', measure);
    const list = box.children[0] as typeof box;
    const { border, lineWidth, carousel } = getTokens();
    await fireEvent(list, 'focus', { target: 'list', currentTarget: 'list' });
    expect(box.children).toHaveLength(2);
    expect(box.children.at(-1)).toHaveStyle({ borderColor: border.focus, borderWidth: lineWidth.focus, top: -carousel.bleed, bottom: 0, pointerEvents: 'none' });
    await fireEvent(list, 'blur');
    expect(box.children).toHaveLength(1);
  });

  it('yazısı kısa olan kart en uzununun boyuna uzar', async () => {
    const cards = items.map((item) => ({ ...item, content: <Card testID={item.id}>{item.content}</Card> }));
    const { getByTestId } = await render(<Carousel testID="cities" label="Cities" items={cards} />);
    await fireEvent(getByTestId('cities').children[0] as never, 'layout', measure);
    // Kartı saran kutuyu dizi en uzun karta göre gerer, kart da o kutuyu doldurur.
    expect(getByTestId('Istanbul')).toHaveStyle({ flex: 1 });
  });

  it('noktaların arası hep eşittir: bulunulan genişler, öbürleri iki yana açılır', async () => {
    const { getByTestId } = await render(<Carousel testID="cities" label="Cities" items={items} defaultValue={1} />);
    await fireEvent(getByTestId('cities').children[0] as never, 'layout', measure);
    const dots = getByTestId('cities').queryAll((node) => styleOf(node).width === 8 && styleOf(node).height === 8);
    expect(dots.map((dot) => styleOf(dot).transform)).toEqual([[{ translateX: -8 }], [{ translateX: 0 }], [{ translateX: 8 }], [{ translateX: 8 }]]);
    expect(styleOf(dots[1]!.children[0] as typeof dots[0])).toMatchObject({ left: -8, right: -8, opacity: 1 });
  });
});
