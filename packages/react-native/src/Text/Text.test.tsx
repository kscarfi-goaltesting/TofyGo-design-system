import { fireEvent } from '@testing-library/react-native';
import { textSizes } from '@ds/core';
import { getTokens } from '@ds/tokens/native';
import { Dimensions, StyleSheet } from 'react-native';
import { render } from '../../test/render.tsx';
import { Heading } from '../Heading/Heading.tsx';
import { Text } from './Text.tsx';

const style = (element: { props: { style?: unknown } }) => StyleSheet.flatten(element.props.style as never) as { fontFamily: string; fontSize: number; lineHeight: number; maxWidth: number; textAlign: string };

describe('Text', () => {
  it('hiçbir yazı 15 px’in, gövde 18 px’in altına inmez', async () => {
    const { getByText } = await render(
      <>
        {textSizes.map((size) => (
          <Text key={size} size={size}>
            {size}
          </Text>
        ))}
      </>,
    );
    const sizes = Object.fromEntries(textSizes.map((size) => [size, style(getByText(size)).fontSize]));
    expect(Math.min(...Object.values(sizes))).toBe(15);
    expect(sizes.body).toBe(18);
  });

  it('dilini söyler, fazla satırı keser', async () => {
    const { getByText } = await render(
      <Text lang="en" maxLines={2}>
        an umbrella
      </Text>,
    );
    expect(getByText('an umbrella')).toHaveProp('accessibilityLanguage', 'en');
    expect(getByText('an umbrella')).toHaveProp('numberOfLines', 2);
  });

  it('kullanıcının yazı boyu ayarını kapatmaz', async () => {
    const { getByText } = await render(<Text>an umbrella</Text>);
    expect(getByText('an umbrella').props.allowFontScaling).not.toBe(false);
    expect(getByText('an umbrella').props.maxFontSizeMultiplier).toBeUndefined();
  });

  it('öğretilen kelime bölünmez: sığmazsa küçülür, 15 px altına inmez', async () => {
    jest.spyOn(Dimensions, 'get').mockReturnValue({ width: 360, height: 800, scale: 3, fontScale: 1 });
    const { getByText } = await render(<Text size="word">umbrella</Text>);
    const whole = style(getByText('umbrella')).fontSize;
    await fireEvent(getByText('umbrella'), 'textLayout', { nativeEvent: { lines: [{ text: 'umbrel', width: 90 }, { text: 'la', width: 20 }] } });
    expect(style(getByText('umbrella')).fontSize).toBeLessThan(whole);
    expect(style(getByText('umbrella')).fontSize).toBeGreaterThanOrEqual(15);
    jest.restoreAllMocks();
  });

  it('kalın yazı aynı boyda kalır', async () => {
    const { getByText } = await render(
      <>
        <Text>plain</Text>
        <Text strong>strong</Text>
      </>,
    );
    expect(style(getByText('strong')).fontSize).toBe(style(getByText('plain')).fontSize);
    expect(getByText('strong').props.style).not.toEqual(getByText('plain').props.style);
  });

  it('cümlenin içindeki parça cümlenin boyundadır, vurgu kalındır', async () => {
    const { getByText } = await render(
      <Text size="helper" testID="sentence">
        Pick the <Text>red</Text> <Text strong>umbrella</Text>
      </Text>,
    );
    const { fontSize, lineHeight } = getTokens().type.helper;
    for (const part of ['red', 'umbrella']) expect(style(getByText(part))).toMatchObject({ fontSize, lineHeight });
    expect(style(getByText('umbrella')).fontFamily).toBe(getTokens().type.bodyStrong.fontFamily);
  });

  it('başlığın içindeki parça başlığın yazısında kalır', async () => {
    const { getByText } = await render(
      <Heading level={2}>
        Where to <Text strong>today?</Text>
      </Heading>,
    );
    const { fontFamily, fontSize } = getTokens().type.title.narrow;
    expect(style(getByText('today?'))).toMatchObject({ fontFamily, fontSize });
  });
});
