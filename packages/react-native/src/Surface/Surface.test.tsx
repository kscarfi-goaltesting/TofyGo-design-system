import { fireEvent } from '@testing-library/react-native';
import { surfaceTones } from '@tofygo/core';
import { getTokens } from '@tofygo/tokens/native';
import { StyleSheet } from 'react-native';
import { render } from '../../test/render.tsx';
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
});
