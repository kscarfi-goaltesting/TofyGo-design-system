import { fireEvent } from '@testing-library/react-native';
import { emblemShape } from '@ds/brand';
import { denseTones, surfaceTones } from '@ds/core';
import { getTokens } from '@ds/tokens/native';
import { StyleSheet } from 'react-native';
import { SafeAreaInsetsContext } from 'react-native-safe-area-context';
import { render } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { Card } from '../Card/Card.tsx';
import { SafeAreaScreen } from '../SafeAreaScreen/SafeAreaScreen.tsx';
import { Text } from '../Text/Text.tsx';
import { TextField } from '../TextField/TextField.tsx';
import { Surface } from './Surface.tsx';

const layout = (width: number, height: number) => ({ nativeEvent: { layout: { x: 0, y: 0, width, height } } });
const flat = (element: { props: { style?: unknown } }) => StyleSheet.flatten(element.props.style as never) as { backgroundColor: string; borderRadius: number; color: string };

describe('Surface', () => {
  it('on tonun her biri kendi rengini token’dan alır', async () => {
    const { tone } = getTokens();
    const { getByTestId } = await render(
      <>
        {surfaceTones.map((name) => (
          <Surface key={name} tone={name} testID={name}>
            {null}
          </Surface>
        ))}
      </>,
    );
    for (const name of surfaceTones) expect(flat(getByTestId(name)).backgroundColor).toBe(tone[name].surface);
  });

  it('koyu temada renkli kart ışıklı kalır, aynı ton tam ekranda geceye döner', async () => {
    const [light, dark] = [getTokens(), getTokens({ theme: 'dark' })];
    const { getByTestId, getByText } = await render(
      <>
        <Surface tone="success" testID="card">
          <Text>card</Text>
        </Surface>
        <Surface tone="success" fill testID="screen">
          <Text>screen</Text>
        </Surface>
      </>,
      { theme: 'dark' },
    );
    expect([flat(getByTestId('card')).backgroundColor, flat(getByText('card')).color]).toEqual([light.tone.success.surface, light.text.default]);
    expect([flat(getByTestId('screen')).backgroundColor, flat(getByText('screen')).color]).toEqual([dark.tone.success.surface, dark.text.default]);
  });

  it('yetişkin alanının hata cümlesi koyu ve canlı zeminde ana metnin rengindedir, öbürlerinde kırmızıdır', async () => {
    const { getByText } = await render(
      <>
        {surfaceTones.map((tone) => (
          <Surface key={tone} tone={tone}>
            <Text>{`words on ${tone}`}</Text>
            <TextField label={`Class name on ${tone}`} status="danger" message={`Write a name on ${tone}.`} />
          </Surface>
        ))}
      </>,
      { audience: 'adult' },
    );
    for (const tone of surfaceTones) {
      const same = flat(getByText(`Write a name on ${tone}.`, { includeHiddenElements: true })).color === flat(getByText(`words on ${tone}`)).color;
      expect([tone, same]).toEqual([tone, denseTones.includes(tone)]);
    }
  });

  it('sakin zeminde ikincil buton zeminle aynı renkte kalmaz', async () => {
    const t = getTokens();
    const { getByRole } = await render(
      <Surface tone="calm">
        <Button variant="secondary">Listen</Button>
      </Surface>,
    );
    expect(flat(getByRole('button', { name: 'Listen' })).backgroundColor).toBe(t.fill.secondary.onCalm);
    expect(t.fill.secondary.onCalm).not.toBe(t.tone.calm.surface);
  });

  it('dev iz ölçü gelince çizilir, okuyucu onu atlar', async () => {
    const { getByTestId, toJSON } = await render(
      <Surface emblem="bottom-right" testID="surface">
        <Text>We were here!</Text>
      </Surface>,
    );
    expect(JSON.stringify(toJSON())).not.toContain('RNSVG');
    await fireEvent(getByTestId('surface'), 'layout', layout(320, 480));
    // Kendi amblemi olmayan marka iz basmaz, boş kabı da kalmaz.
    for (const part of ['RNSVG', '"aria-hidden":true']) expect([part, JSON.stringify(toJSON()).includes(part)]).toEqual([part, emblemShape.own]);
  });

  it('şehir verilince dev izin parçalarında dört ayrı şehir görünür, iz en az 480 olur', async () => {
    const { getByTestId, toJSON } = await render(
      <Surface emblem="bottom-right" city="london" testID="surface">
        <Text>We were here!</Text>
      </Surface>,
    );
    await fireEvent(getByTestId('surface'), 'layout', layout(390, 844));
    const drawn = JSON.stringify(toJSON());
    expect(drawn.match(/"type":"RNSVGImage"/g)).toHaveLength(4);
    expect(drawn).toContain('"bbWidth":480');
  });

  it.each([[600, 800, 506.88], [834, 844, 534.7584], [1024, 768, 737.28]])('şehir penceresi ekrana göre büyür, dik ekranda alt yarıda kalır (%i × %i)', async (width, height, size) => {
    const { getByTestId, toJSON } = await render(
      <Surface emblem="bottom-right" city="london" testID="surface">
        <Text>We were here!</Text>
      </Surface>,
    );
    await fireEvent(getByTestId('surface'), 'layout', layout(width, height));
    const drawn = Number(/"bbWidth":([\d.]+)/.exec(JSON.stringify(toJSON()))?.[1]);
    expect(drawn).toBeCloseTo(size, 2);
  });

  it('tam ekranda köşe düzdür, kart gibi durunca yuvarlanır', async () => {
    const { getByTestId } = await render(
      <>
        <Surface testID="screen" fill>
          {null}
        </Surface>
        <Surface testID="card" rounded>
          {null}
        </Surface>
      </>,
    );
    expect(flat(getByTestId('screen')).borderRadius).toBe(0);
    expect(flat(getByTestId('card')).borderRadius).toBe(getTokens().surface.radius);
  });

  it('marka yüzeyinin ana butonu zeminin tersidir; içindeki başka yüzey kendi butonuna döner', async () => {
    const { getByTestId } = await render(
      <Surface tone="brand">
        <Button testID="on-brand">Continue</Button>
        <Surface tone="finale">
          <Button testID="on-finale">Start</Button>
        </Surface>
        <Surface tone="welcome">
          <Button testID="on-welcome">Listen</Button>
        </Surface>
      </Surface>,
    );
    const { fill } = getTokens({ theme: 'dark' });
    const drawn = (id: string) => JSON.stringify(getByTestId(id).toJSON());
    expect(drawn('on-brand')).toContain(`"backgroundColor":"${fill.inverse.default}"`);
    for (const id of ['on-finale', 'on-welcome']) expect(drawn(id)).toContain(`"backgroundColor":"${fill.primary.default}"`);
  });

  it('aynı tonun içindeki kart çizilmez: girintisi, köşesi ve zemini kalkar', async () => {
    const { getByTestId } = await render(
      <Surface tone="record" padding="none">
        <Surface tone="record" rounded testID="same">
          {null}
        </Surface>
        <Surface tone="notice" rounded>
          <Surface tone="record" rounded testID="again">
            {null}
          </Surface>
        </Surface>
        <Card>
          <Surface tone="record" rounded testID="card">
            {null}
          </Surface>
        </Card>
      </Surface>,
    );
    // Card kendi zeminini çizer: içindeki yüzey yine karttır.
    expect(flat(getByTestId('card')).backgroundColor).toBe(getTokens().tone.record.surface);
    expect(flat(getByTestId('same'))).toMatchObject({ backgroundColor: 'transparent', borderRadius: 0 });
    expect(flat(getByTestId('again')).backgroundColor).toBe(getTokens().tone.record.surface);
    expect(flat(getByTestId('again')).borderRadius).toBe(getTokens().surface.radius);
  });

  it('koyu temada kart hiçbir zeminde kaybolmaz: rengi zeminden de izden de ayrıdır', async () => {
    const { tone } = getTokens({ theme: 'dark' });
    const { getByTestId } = await render(
      <>
        {surfaceTones.map((name) => (
          <Surface key={name} tone={name} fill>
            <Card testID={`card on ${name}`}>
              <Text>Your week</Text>
            </Card>
          </Surface>
        ))}
      </>,
      { theme: 'dark' },
    );
    const lost = surfaceTones.filter((name) => [tone[name].surface, tone[name].emblem].includes(flat(getByTestId(`card on ${name}`)).backgroundColor));
    expect(lost).toEqual([]);
  });

  it('ekranı kaplayan yüzeyde içerik çentiğin ve alt çizginin altına girmez; payı veren ekranın içinde ikinci kez eklenmez', async () => {
    const pad = getTokens().surface.padding.lg;
    const { getByText } = await render(
      <SafeAreaInsetsContext value={{ top: 62, right: 0, bottom: 34, left: 0 }}>
        <Surface fill>
          <Text>alone</Text>
        </Surface>
        <Surface>
          <Text>card</Text>
        </Surface>
        <SafeAreaScreen>
          <Surface tone="calm" fill>
            <Text>inside</Text>
          </Surface>
        </SafeAreaScreen>
      </SafeAreaInsetsContext>,
    );
    const room = (name: string) => {
      const { padding, paddingTop = padding, paddingBottom = padding, paddingLeft = padding } = StyleSheet.flatten(getByText(name).parent!.props.style as never) as Record<string, number>;
      return [paddingTop, paddingBottom, paddingLeft];
    };
    expect(room('alone')).toEqual([62, 34, pad]);
    expect(room('card')).toEqual([pad, pad, pad]);
    expect(room('inside')).toEqual([pad, pad, pad]);
  });
});
