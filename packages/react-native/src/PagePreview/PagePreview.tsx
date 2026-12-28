import { useState } from 'react';
import { Image, StyleSheet, Text, View, type TextStyle } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { wordSources } from '@ds/art/native';
import { cardWord, firstCards, firstLines, lineTop, sheet, sheetRules, wordOnSheet, writingLine, type PageFace, type PagePreviewProps as CorePagePreviewProps } from '@ds/core';
import { fontLines } from '@ds/tokens/native';
import { useTokens } from '../AppProvider/context.ts';
import type { NativeProps } from '../internal/native-props.ts';

/** Bu kadar kart kaç sayfa tutar? Kartta yazan sayfa sayısı bundan gelir. */
export { sheetsFor } from '@ds/core';

export interface PagePreviewProps extends CorePagePreviewProps, NativeProps {}

export function PagePreview({ label, face, pages = 1, size = 'md', testID, style, ref }: PagePreviewProps) {
  const t = useTokens();
  const token = t.pagePreview;
  const full = (token.height[size] * sheet.width) / sheet.height;
  // Dar yerde kâğıt küçülür, içindekiler onunla birlikte küçülür.
  const [width, setWidth] = useState(full);
  const mm = (width - 2 * token.line) / sheet.width;
  const paper = [styles.paper, { borderWidth: token.line, borderColor: token.edge, borderRadius: token.radius, backgroundColor: token.paper }];
  const { cut, line } = sheetRules(face.kind);
  const rule = { stroke: token.ink, strokeWidth: 1, fill: 'none' } as const;
  return (
    <View ref={ref} testID={testID} accessible role="img" aria-label={label} onLayout={({ nativeEvent }) => setWidth(nativeEvent.layout.width)} style={[styles.box, { width: full }, style]}>
      {pages > 1 && <View testID="behind" style={[paper, styles.behind, { top: token.behind, left: token.behind, right: -token.behind, bottom: -token.behind }]} />}
      <View aria-hidden style={paper}>
        <Svg width="100%" height="100%" viewBox={`0 0 ${sheet.width} ${sheet.height}`} style={[styles.rules, { opacity: token.soft }]}>
          <Path d={cut} strokeDasharray={[4, 3]} {...rule} />
          {line !== '' && <Path d={line} {...rule} />}
        </Svg>
        <Face face={face} mm={mm} />
      </View>
    </View>
  );
}

/** Kâğıt büyük yazı ayarıyla değişmez. Satırın boyu fontun kendi satırıdır: iOS daha kısasında harfin üstünü keser. */
function useSheetType(mm: number): (size: number) => TextStyle & { above: number } {
  const { type, ink } = useTokens().pagePreview;
  const { line, below } = fontLines[type.fontFamily]!;
  return (size) => ({ fontFamily: type.fontFamily, fontSize: size * mm, lineHeight: line * size * mm, color: ink, textAlign: 'center', above: (line - below) * size * mm });
}

function Face({ face, mm }: { face: PageFace; mm: number }) {
  const token = useTokens().pagePreview;
  const typeOf = useSheetType(mm);
  const word = (text: string, size: number, key?: number, style?: TextStyle) => {
    const { above: _above, ...type } = typeOf(size);
    return (
      <Text key={key} allowFontScaling={false} style={[type, style]}>
        {text}
      </Text>
    );
  };
  if (face.kind === 'cards')
    return (
      <View style={[styles.cards, { top: sheet.edge * mm, bottom: sheet.edge * mm, left: sheet.edge * mm, right: sheet.edge * mm }]}>
        {firstCards(face).map((card, index) => {
          // Markanın çizmediği kelimede kartta yalnızca yazı durur.
          const picture = card?.word && wordSources[card.word];
          return (
            <View key={index} style={styles.card}>
              {picture && <Image source={picture} accessible={false} fadeDuration={0} resizeMode="contain" style={{ width: 54 * mm, height: 54 * mm }} />}
              {card && word(card.text, cardWord(card.text, Boolean(picture)))}
            </View>
          );
        })}
      </View>
    );
  if (face.kind === 'lines') {
    const { above, ...type } = typeOf(writingLine.size);
    return firstLines(face).map((letter, index) => (
      // Harfin tabanı alttaki çizgiye oturur. İlki örnektir, öbürlerinin üstünden gidilir.
      <View key={letter} style={[styles.line, { top: (lineTop(index) + writingLine.tall) * mm - above, left: sheet.edge * mm, right: sheet.edge * mm }]}>
        {[0, 1, 2].map((copy) => (
          <Text key={copy} allowFontScaling={false} style={[type, copy > 0 && { opacity: token.soft }]}>
            {letter}
          </Text>
        ))}
      </View>
    ));
  }
  return <View style={[styles.title, { top: 14 * mm, left: sheet.edge * mm, right: sheet.edge * mm }]}>{word(face.title, wordOnSheet(face.title, 20, sheet.width - 2 * sheet.edge))}</View>;
}

const styles = StyleSheet.create({
  box: { maxWidth: '100%', flexShrink: 0 },
  paper: { width: '100%', aspectRatio: sheet.width / sheet.height, overflow: 'hidden' },
  behind: { position: 'absolute', width: undefined, aspectRatio: undefined },
  rules: { position: 'absolute' },
  cards: { position: 'absolute', flexDirection: 'row', flexWrap: 'wrap' },
  card: { width: '50%', height: `${100 / 3}%`, alignItems: 'center', justifyContent: 'center' },
  line: { position: 'absolute', flexDirection: 'row', justifyContent: 'space-around' },
  title: { position: 'absolute' },
});
