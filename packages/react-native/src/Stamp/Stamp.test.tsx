import { AccessibilityInfo, StyleSheet, View } from 'react-native';
import { fireEvent } from '@testing-library/react-native';
import { cityNames, type CityName } from '@ds/art';
import { isDrawnCity } from '@ds/core';
import { render } from '../../test/render.tsx';
import { Stamp } from './Stamp.tsx';

const angles = (json: string) => [...json.matchAll(/"rotate":"(-?[\d.]+)deg"/g)].map(([, angle]) => Number(angle));

describe('Stamp', () => {
  it('şehrin adıyla okunur, boş yer "eksik" demez', async () => {
    const { getByRole, update } = await render(<Stamp city="new-york" />);
    expect(getByRole('img', { name: 'New York stamp' })).toBeOnTheScreen();
    await update(<Stamp city="new-york" state="empty" />);
    expect(getByRole('img', { name: 'A space for the New York stamp' })).toBeOnTheScreen();
  });

  it('her şehir hep aynı açıyla eğik durur', async () => {
    const all = (
      <View>
        {cityNames.map((city) => (
          <Stamp key={city} city={city} decorative />
        ))}
      </View>
    );
    const child = angles(JSON.stringify((await render(all)).toJSON()));
    expect(child).toHaveLength(cityNames.length);
    for (const angle of child) {
      expect(Math.abs(angle)).toBeGreaterThanOrEqual(4);
      expect(Math.abs(angle)).toBeLessThanOrEqual(9);
    }
  });

  it('mürekkep: dokunun üstüne dolu çizim basıldığı kadar iner; verilmezse tek çizim vardır', async () => {
    const layers = async (ink?: number) => {
      const { container, unmount } = await render(<Stamp city="london" ink={ink} />);
      const found = container.queryAll((node) => node.type === 'Image').map((node) => StyleSheet.flatten(node.props.style).opacity as number | undefined);
      await unmount();
      return found;
    };
    // Adı yazılan damganın çizimi yoktur.
    const one = isDrawnCity('london') ? [undefined] : [];
    for (const ink of [undefined, 0, 1]) expect(await layers(ink)).toEqual(one);
    expect(await layers(0.4)).toEqual(isDrawnCity('london') ? [undefined, 0.4] : []);
  });

  it('markanın çizmediği yerin damgasında adı yazar; altında boş yer kalmaz', async () => {
    const { getByRole, toJSON, update } = await render(<Stamp city={'new-carthage' as CityName} />);
    expect(getByRole('img', { name: 'New Carthage stamp' })).toBeOnTheScreen();
    const words = () => [...JSON.stringify(toJSON()).matchAll(/"content":"([^"]+)"/g)].map(([, text]) => text);
    expect(words()).toEqual(['New', 'Carthage']);
    await update(<Stamp city={'new-carthage' as CityName} state="empty" />);
    expect(JSON.stringify(toJSON())).toContain('strokeDasharray');
    await update(<Stamp city={'new-carthage' as CityName} />);
    expect(JSON.stringify(toJSON())).not.toContain('strokeDasharray');
  });

  it('basınca ses ve titreşim ister, şehri duyurur; dokunuş keser', async () => {
    const say = jest.spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions').mockClear();
    jest.useFakeTimers();
    const first = await render(<Stamp city="london" animated />);
    await jest.advanceTimersByTimeAsync(400);
    expect(first.play.mock.calls).toEqual([['stamp']]);
    expect(say).toHaveBeenCalledWith('London is in your passport.', { queue: true });

    const second = await render(<Stamp city="tokyo" animated testID="stamp" />);
    await fireEvent(second.getByTestId('stamp'), 'startShouldSetResponderCapture');
    await jest.advanceTimersByTimeAsync(1000);
    expect(second.play).not.toHaveBeenCalled();
    jest.useRealTimers();
  });

  (isDrawnCity('cairo') ? it : it.skip)('boş yer, damganın çizimi açılana kadar durur; baştan basılı duran damga boş yer göstermez', async () => {
    const { container, update } = await render(<Stamp city="cairo" />);
    const place = () => container.queryAll((node) => node.props['strokeDasharray'] !== undefined).length > 0;
    const print = () => container.queryAll((node) => node.type === 'Image')[0]!;
    expect(place()).toBe(false);
    await update(<Stamp city="cairo" state="empty" />);
    expect(place()).toBe(true);
    await update(<Stamp city="cairo" />);
    expect(place()).toBe(true);
    await fireEvent(print(), 'load');
    expect(place()).toBe(false);
    // Yeniden boşalan yer, yeniden basılınca yine bekler.
    await update(<Stamp city="cairo" state="empty" />);
    await update(<Stamp city="cairo" />);
    expect(place()).toBe(true);
  });

  it('boyunu ölçekten alır', async () => {
    const { getByTestId } = await render(<Stamp city="rio" size="lg" testID="stamp" />);
    expect(StyleSheet.flatten(getByTestId('stamp').props.style)).toMatchObject({ width: 160, maxWidth: '100%' });
  });

  it.each([80, 320])('kap boş yeri %d px yapınca çizgisi aynı kalınlıkta görünür; boş yerde amblem yoktur', async (width) => {
    const { getByTestId, toJSON } = await render(<Stamp city="rio" state="empty" size="lg" testID="stamp" />);
    const lines = () => [...JSON.stringify(toJSON()).matchAll(/"strokeWidth":"?([\d.]+)/g)].map(([, line]) => Number(line));
    const paths = () => JSON.stringify(toJSON()).match(/"type":"RNSVGPath"/g);
    const [first] = lines();
    expect(paths()).toHaveLength(1);
    await fireEvent(getByTestId('stamp'), 'layout', { nativeEvent: { layout: { x: 0, y: 0, width, height: width } } });
    expect(lines()).toEqual([(first! * 160) / width]);
    expect(paths()).toHaveLength(1);
  });
});
