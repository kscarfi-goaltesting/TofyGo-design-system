import { Dimensions, StyleSheet } from 'react-native';
import { brandFolder } from '../../test/brand-folder.ts';
import { render } from '../../test/render.tsx';
import { Heading } from '../Heading/Heading.tsx';
import { fontLines, getTokens } from '@ds/tokens/native';

const { readFileSync } = jest.requireActual<{ readFileSync: (path: string) => Uint8Array }>('node:fs');

/** Fontun `hhea` tablosundaki satır ve taban çizgisinin altı, yazı boyunun katı olarak. */
function linesOf(file: string) {
  const { buffer, byteOffset, byteLength } = readFileSync(file);
  const font = new DataView(buffer, byteOffset, byteLength);
  const tables = Array.from({ length: font.getUint16(4) }, (_, index) => 12 + 16 * index);
  const at = (tag: string) => font.getUint32(tables.find((entry) => [...tag].every((letter, index) => font.getUint8(entry + index) === letter.charCodeAt(0)))! + 8);
  const [above, below, gap] = [4, 6, 8].map((offset) => font.getInt16(at('hhea') + offset) / font.getUint16(at('head') + 18)) as [number, number, number];
  return { line: above - below + gap, below: -below };
}

/** Başlık fontunun kendi satırı. Yazı ölçüsünün satırından uzunsa pay gerekir; hangisinin uzun olduğu markanın fontuna bağlıdır. */
const ownLine = (fontSize: number) => fontLines[getTokens().type.title.narrow.fontFamily]!.line * fontSize;

describe('Font satırı', () => {
  it.each(Object.keys(fontLines))('%s ölçüsü font dosyasındakiyle aynıdır', (name) => {
    const { line, below } = linesOf(`${brandFolder}/fonts/${name}.ttf`);
    expect(line).toBeCloseTo(fontLines[name]!.line, 3);
    expect(below).toBeCloseTo(fontLines[name]!.below, 3);
  });

  it('iOS’ta başlığın kutusu fontun satırından kısa kalmaz, yerleşimdeki boyu değişmez', async () => {
    const { getByText } = await render(<Heading level={2}>İstanbul’da ilk durak</Heading>);
    const { fontSize, lineHeight, paddingTop, marginTop, marginBottom, top } = StyleSheet.flatten(getByText('İstanbul’da ilk durak').props.style) as Record<string, number>;
    // Yazı telefonun yazı ölçeğiyle kendisi büyür, pay büyümez: burada ölçekle çarpılmıştır.
    expect(lineHeight! + paddingTop! / Dimensions.get('window').fontScale).toBeCloseTo(Math.max(ownLine(fontSize!), lineHeight!), 3);
    expect(paddingTop! + marginTop! + marginBottom!).toBeCloseTo(0, 3);
    // Pay üstle alt arasında yarı yarıyadır: kutu, satırının payın yarısı kadar üstünde başlar.
    expect(marginTop! + top!).toBeCloseTo(-paddingTop! / 2, 3);
  });

  it('iOS’un bildirdiği taban çizgisi başlığın göründüğü çizgidir', async () => {
    const { getByText } = await render(<Heading level={2}>My passport</Heading>);
    const { fontSize, lineHeight, paddingTop, marginTop, top } = StyleSheet.flatten(getByText('My passport').props.style) as Record<string, number>;
    // iOS üst payı saymadan `marginTop + satırın çizgisi` der. Göründüğü yer `marginTop + top + paddingTop + satırın çizgisi`.
    expect(top! + paddingTop!).toBeCloseTo(0, 3);
    expect([paddingTop! > 0, marginTop! > 0]).toEqual(Array(2).fill(ownLine(fontSize!) > lineHeight!));
  });
});
