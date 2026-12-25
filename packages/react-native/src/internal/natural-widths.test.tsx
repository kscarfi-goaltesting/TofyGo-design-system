import { Text, View, type LayoutChangeEvent } from 'react-native';
import { fireEvent } from '@testing-library/react-native';
import { render } from '../../test/render.tsx';
import { useNaturalWidths } from './room.tsx';

/** Yazının 90 px istediği bir satır. `now` dizinin enidir, iki yanda 10 px pay durur. */
function Row({ now, name = 'Listen' }: { now: number; name?: string }) {
  const widths = useNaturalWidths(now);
  const { key, onLayout } = widths.measure(name, 20);
  return (
    <View testID="row" aria-label={String(widths.of(name, 20) ?? 'ölçülüyor')}>
      <Text key={key} testID="word" accessibilityHint={key} onLayout={onLayout as (event: LayoutChangeEvent) => void}>
        {name}
      </Text>
    </View>
  );
}

describe('useNaturalWidths', () => {
  const start = async (now: number) => {
    const { getByTestId, update } = await render(<Row now={now} />);
    return {
      measure: (width: number) => fireEvent(getByTestId('word'), 'layout', { nativeEvent: { layout: { x: 0, y: 0, width, height: 22 } } }),
      give: (next: number, name?: string) => update(<Row now={next} {...(name && { name })} />),
      width: () => getByTestId('row').props['aria-label'] as string,
      box: () => getByTestId('word').props.accessibilityHint as string,
    };
  };

  it('sığan yazının ilk ölçüsü geçerlidir: dizinin eni değişince yeniden ölçülmez, sıkışınca küçülmez', async () => {
    const row = await start(0);
    await row.measure(90);
    await row.give(300);
    expect(row.width()).toBe('90');
    const box = row.box();
    await row.give(100);
    await row.measure(60);
    await row.give(600);
    expect(row.width()).toBe('90');
    expect(row.box()).toBe(box);
  });

  it('dar bir andayken kesilen ölçüye güvenilmez: dizi genişleyince yazı yeniden doğar ve yeniden ölçülür', async () => {
    const row = await start(0);
    await row.measure(60);
    await row.give(80);
    // O dizide daha geniş olamaz: ölçü şimdilik geçerlidir.
    expect(row.width()).toBe('60');
    const box = row.box();
    await row.give(300);
    expect(row.width()).toBe('ölçülüyor');
    expect(row.box()).not.toBe(box);
    await row.measure(90);
    expect(row.width()).toBe('90');
  });

  it('yazı değişince ölçü yeniden alınır, eski yazıya dönünce eldeki kullanılır', async () => {
    const row = await start(300);
    await row.measure(90);
    await row.give(300, 'Read');
    expect(row.width()).toBe('ölçülüyor');
    await row.measure(50);
    expect(row.width()).toBe('50');
    await row.give(300);
    expect(row.width()).toBe('90');
  });
});
