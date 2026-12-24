import { fireEvent } from '@testing-library/react-native';
import { surfaceTones } from '@tofygo/core';
import { getTokens } from '@tofygo/tokens/native';
import { StyleSheet } from 'react-native';
import { render } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { Card } from '../Card/Card.tsx';
import { Text } from '../Text/Text.tsx';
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
    for (const name of surfaceTones) expect(flat(getByTestId(name)).backgroundColor).toBe(tone[name === 'street-light' ? 'streetLight' : name].surface);
  });

  it('koyu temada renkli kart ışıklı kalır, aynı ton tam ekranda geceye döner', async () => {
    const [light, dark] = [getTokens(), getTokens({ theme: 'dark' })];
    const { getByTestId, getByText } = await render(
      <>
        <Surface tone="mint" testID="card">
          <Text>card</Text>
        </Surface>
        <Surface tone="mint" fill testID="screen">
          <Text>screen</Text>
        </Surface>
      </>,
      { theme: 'dark' },
    );
    expect([flat(getByTestId('card')).backgroundColor, flat(getByText('card')).color]).toEqual([light.tone.mint.surface, light.text.default]);
    expect([flat(getByTestId('screen')).backgroundColor, flat(getByText('screen')).color]).toEqual([dark.tone.mint.surface, dark.text.default]);
  });

  it('dev iz ölçü gelince çizilir, okuyucu onu atlar', async () => {
    const { getByTestId, toJSON } = await render(
      <Surface paw="bottom-right" testID="surface">
        <Text>We were here!</Text>
      </Surface>,
    );
    expect(JSON.stringify(toJSON())).not.toContain('RNSVG');
    await fireEvent(getByTestId('surface'), 'layout', layout(320, 480));
    expect(JSON.stringify(toJSON())).toContain('RNSVG');
    expect(JSON.stringify(toJSON())).toContain('"aria-hidden":true');
  });

  it('şehir verilince dev izin parmaklarında dört ayrı şehir görünür, iz en az 480 olur', async () => {
    const { getByTestId, toJSON } = await render(
      <Surface paw="bottom-right" city="london" testID="surface">
        <Text>We were here!</Text>
      </Surface>,
    );
    await fireEvent(getByTestId('surface'), 'layout', layout(390, 844));
    const drawn = JSON.stringify(toJSON());
    expect(drawn.match(/"type":"RNSVGImage"/g)).toHaveLength(4);
    expect(drawn).toContain('"bbWidth":480');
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
    expect(flat(getByTestId('card')).borderRadius).toBeGreaterThan(0);
  });

  it('Passport yüzeyin ana butonu zeminin tersidir; içindeki başka yüzey kendi butonuna döner', async () => {
    const { getByTestId } = await render(
      <Surface tone="passport">
        <Button testID="on-passport">Continue</Button>
        <Surface tone="night">
          <Button testID="on-night">Start</Button>
        </Surface>
        <Surface tone="dusk">
          <Button testID="on-dusk">Listen</Button>
        </Surface>
      </Surface>,
    );
    const { fill } = getTokens({ theme: 'dark' });
    const drawn = (id: string) => JSON.stringify(getByTestId(id).toJSON());
    expect(drawn('on-passport')).toContain(`"backgroundColor":"${fill.inverse.default}"`);
    for (const id of ['on-night', 'on-dusk']) expect(drawn(id)).toContain(`"backgroundColor":"${fill.primary.default}"`);
  });

  it('aynı tonun içindeki kart çizilmez: girintisi, köşesi ve zemini kalkar', async () => {
    const { getByTestId } = await render(
      <Surface tone="paper" padding="none">
        <Surface tone="paper" rounded testID="same">
          {null}
        </Surface>
        <Surface tone="sun" rounded>
          <Surface tone="paper" rounded testID="again">
            {null}
          </Surface>
        </Surface>
        <Card>
          <Surface tone="paper" rounded testID="card">
            {null}
          </Surface>
        </Card>
      </Surface>,
    );
    // Card kendi zeminini çizer: içindeki yüzey yine karttır.
    expect(flat(getByTestId('card')).backgroundColor).toBe(getTokens().tone.paper.surface);
    expect(flat(getByTestId('same'))).toMatchObject({ backgroundColor: 'transparent', borderRadius: 0 });
    expect(flat(getByTestId('again')).backgroundColor).toBe(getTokens().tone.paper.surface);
    expect(flat(getByTestId('again')).borderRadius).toBeGreaterThan(0);
  });
});
