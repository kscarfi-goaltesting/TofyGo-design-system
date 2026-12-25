import { fireEvent } from '@testing-library/react-native';
import { emblemShape } from '@ds/brand';
import { letterWidth, longestWord } from '@ds/core';
import { Dimensions, Platform, StyleSheet } from 'react-native';
import { render } from '../../test/render.tsx';
import { textScale } from './text-scale.ts';
import { FaceEmblem, WordFace } from './word-face.tsx';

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

describe('FaceEmblem', () => {
  it('köşedeki iz yerine göre küçülür, sığmayınca çizilmez', async () => {
    const { root } = await render(<FaceEmblem corner="bottom" color="#000" radius={24} />);
    const [room] = root!.queryAll((node) => node.props['aria-hidden'] === true);
    // Kendi amblemi olmayan marka köşeye iz basmaz.
    expect(room !== undefined).toBe(emblemShape.own);
    if (!room) return;
    const drawn = async (width: number, height: number) => {
      await fireEvent(room, 'layout', { nativeEvent: { layout: { x: 0, y: 0, width, height } } });
      const [svg] = root!.queryAll((node) => node.props.vbWidth !== undefined || node.props.bbWidth !== undefined);
      return svg ? Math.round(parseFloat(String(svg.props.bbWidth))) : 0;
    };
    expect(await drawn(300, 300)).toBe(240);
    expect(await drawn(60, 200)).toBe(144);
    expect(await drawn(300, 90)).toBe(162);
    expect(await drawn(300, 50)).toBe(0);
  });
});
