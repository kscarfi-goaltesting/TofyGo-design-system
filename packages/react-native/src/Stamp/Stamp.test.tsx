import { AccessibilityInfo, StyleSheet, View } from 'react-native';
import { fireEvent } from '@testing-library/react-native';
import { cityNames } from '@ds/art';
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

  it('basınca ses ve titreşim ister, şehri duyurur; dokunuş keser', async () => {
    const say = jest.spyOn(AccessibilityInfo, 'announceForAccessibilityWithOptions').mockClear();
    jest.useFakeTimers();
    const first = await render(<Stamp city="london" animated />);
    await jest.advanceTimersByTimeAsync(400);
    expect(first.onSound.mock.calls).toEqual([['stamp']]);
    expect(first.onHaptic.mock.calls).toEqual([['stamp']]);
    expect(say).toHaveBeenCalledWith('London is in your passport.', { queue: true });

    const second = await render(<Stamp city="tokyo" animated testID="stamp" />);
    await fireEvent(second.getByTestId('stamp'), 'startShouldSetResponderCapture');
    await jest.advanceTimersByTimeAsync(1000);
    expect(second.onSound).not.toHaveBeenCalled();
    jest.useRealTimers();
  });

  it('boyunu ölçekten alır', async () => {
    const { getByTestId } = await render(<Stamp city="rio" size="lg" testID="stamp" />);
    expect(StyleSheet.flatten(getByTestId('stamp').props.style)).toMatchObject({ width: 160, maxWidth: '100%' });
  });

  it('dar kapta boş yerin amblemi de küçülür, çizgisi incelmez', async () => {
    const { getByTestId, toJSON } = await render(<Stamp city="rio" state="empty" size="lg" testID="stamp" />);
    const drawn = () => {
      const json = JSON.stringify(toJSON());
      return { emblem: Number(json.match(/"bbWidth":"?(\d+)"?[,}]/)?.[1]), line: Number(json.match(/"strokeWidth":"?([\d.]+)/)?.[1]) };
    };
    const wide = drawn();
    expect(wide.emblem).toBe(64);
    await fireEvent(getByTestId('stamp'), 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 80, height: 80 } } });
    expect(drawn()).toEqual({ emblem: 32, line: wide.line * 2 });
  });
});
