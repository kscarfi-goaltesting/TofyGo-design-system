import { Text, View, type LayoutChangeEvent } from 'react-native';
import { act, fireEvent } from '@testing-library/react-native';
import { render } from '../../test/render.tsx';
import { useNaturalWidths, useRoom } from './room.tsx';

/** Yazının 90 px istediği bir satır, iki yanında 10 px pay durur. */
function Row({ name = 'Listen' }: { name?: string }) {
  const { seen, probe } = useRoom();
  const widths = useNaturalWidths(seen);
  const { key, onLayout } = widths.measure(name, 20);
  return (
    <View testID="row" aria-label={String(widths.of(name, 20) ?? 'ölçülüyor')}>
      {probe}
      <Text key={key} testID="word" accessibilityHint={key} onLayout={onLayout as (event: LayoutChangeEvent) => void}>
        {name}
      </Text>
    </View>
  );
}

const sized = (width: number) => ({ nativeEvent: { layout: { x: 0, y: 0, width, height: 22 } } });

describe('useNaturalWidths', () => {
  const start = async () => {
    const { getByTestId, update } = await render(<Row />);
    const room = () => getByTestId('row').children[0] as ReturnType<typeof getByTestId>;
    return {
      measure: (width: number) => fireEvent(getByTestId('word'), 'layout', sized(width)),
      give: (width: number) => fireEvent(room(), 'layout', sized(width)),
      /** İki ölçü aynı çizimde işlenir: önce yazınınki, sonra dizininki. */
      both: (word: number, width: number) =>
        act(async () => {
          const [text, box] = [getByTestId('word'), room()].map((node) => (node.props as { onLayout: (event: unknown) => void }).onLayout);
          text!(sized(word));
          box!(sized(width));
        }),
      say: (name?: string) => update(<Row {...(name && { name })} />),
      width: () => getByTestId('row').props['aria-label'] as string,
      box: () => getByTestId('word').props.accessibilityHint as string,
    };
  };

  it('sığan yazının ilk ölçüsü geçerlidir: dizinin eni değişince yeniden ölçülmez, sıkışınca küçülmez', async () => {
    const row = await start();
    await row.both(90, 300);
    expect(row.width()).toBe('90');
    const box = row.box();
    await row.give(100);
    await row.measure(60);
    await row.give(600);
    expect(row.width()).toBe('90');
    expect(row.box()).toBe(box);
  });

  it('dar bir andayken kesilen ölçüye güvenilmez: dizi genişleyince yazı yeniden doğar ve yeniden ölçülür', async () => {
    const row = await start();
    await row.both(60, 80);
    // O dizide daha geniş olamaz: ölçü şimdilik geçerlidir.
    expect(row.width()).toBe('60');
    const box = row.box();
    await row.give(300);
    expect(row.width()).toBe('ölçülüyor');
    expect(row.box()).not.toBe(box);
    await row.measure(90);
    expect(row.width()).toBe('90');
  });

  it('dizinin yeni eni, yazının eski ölçüsüyle aynı anda gelirse ölçü eski ene aittir', async () => {
    const row = await start();
    await row.both(90, 300);
    await row.give(80);
    await row.say('Speak');
    await row.both(60, 300);
    expect(row.width()).toBe('ölçülüyor');
    await row.measure(88);
    expect(row.width()).toBe('88');
  });

  it('dizinin dar eni, yazının kesilen ölçüsünden birkaç çizim sonra gelirse ölçü yine dar ene aittir', async () => {
    const row = await start();
    await row.both(90, 300);
    await row.say('Speak');
    // Telefon dönerken yazı da büyüdü: yazı dar yerde ölçüldü, dizinin yeni eni daha bildirilmedi.
    await row.measure(60);
    expect(row.width()).toBe('60');
    await row.give(80);
    expect(row.width()).toBe('60');
    await row.give(600);
    expect(row.width()).toBe('ölçülüyor');
    await row.measure(88);
    expect(row.width()).toBe('88');
  });

  it('yazı değişince ölçü yeniden alınır, eski yazıya dönünce eldeki kullanılır', async () => {
    const row = await start();
    await row.both(90, 300);
    await row.say('Read');
    expect(row.width()).toBe('ölçülüyor');
    await row.measure(50);
    expect(row.width()).toBe('50');
    await row.say();
    expect(row.width()).toBe('90');
  });
});
