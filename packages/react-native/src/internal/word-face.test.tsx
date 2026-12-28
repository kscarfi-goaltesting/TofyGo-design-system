import { fireEvent } from '@testing-library/react-native';
import { letterWidth, longestWord } from '@ds/core';
import { Dimensions, Platform, StyleSheet } from 'react-native';
import { render } from '../../test/render.tsx';
import { textScale } from './text-scale.ts';
import { WordFace } from './word-face.tsx';

describe('WordFace', () => {
  it('kart dar gelince kelime bölünmez, sığacağı kadar küçülür', async () => {
    jest.spyOn(Dimensions, 'get').mockReturnValue({ width: 360, height: 780, scale: 3, fontScale: 2 });
    const { getByText } = await render(<WordFace text="umbrella" size="lg" />);
    let face = getByText('umbrella').parent!;
    while (!face.props.onLayout) face = face.parent!;
    const size = () => StyleSheet.flatten(getByText('umbrella').props.style) as { fontSize: number; lineHeight: number };
    const before = size();
    const layout = (width: number) => fireEvent(face, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width, height: 200 } } });
    await layout(600);
    expect(size()).toEqual(before);
    await layout(200);
    // Yazı ölçeğiyle birlikte sekiz harf 200 noktaya sığar.
    expect(size().fontSize * 2 * longestWord('umbrella') * letterWidth).toBeCloseTo(200, 1);
    expect(size().lineHeight / size().fontSize).toBeCloseTo(before.lineHeight / before.fontSize, 5);
    jest.restoreAllMocks();
  });
});

describe('WordFace, Android 14 ve sonrası', () => {
  it('büyük yazı ayardan az büyür: kelime gereğinden fazla küçülmez', async () => {
    const version = Object.getOwnPropertyDescriptor(Platform, 'Version')!;
    jest.replaceProperty(Platform, 'OS', 'android');
    Object.defineProperty(Platform, 'Version', { configurable: true, get: () => 36 });
    jest.spyOn(Dimensions, 'get').mockReturnValue({ width: 360, height: 780, scale: 3, fontScale: 2 });
    const { getByText } = await render(<WordFace text="umbrella" size="lg" />);
    let face = getByText('umbrella').parent!;
    while (!face.props.onLayout) face = face.parent!;
    await fireEvent(face, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 160, height: 160 } } });
    const { fontSize } = StyleSheet.flatten(getByText('umbrella').props.style) as { fontSize: number };
    // Ekranda çizilen boy kelimeyi tam 160 noktaya sığdırır.
    expect(fontSize * textScale(fontSize, 2) * longestWord('umbrella') * letterWidth).toBeCloseTo(160, 1);
    jest.restoreAllMocks();
    Object.defineProperty(Platform, 'Version', version);
  });
});
