import { StyleSheet } from 'react-native';
import Animated from 'react-native-reanimated';
import { AnswerGroupTexts, useAnswerFlow, useFresh, useMessages, type AnswerGroupProps as CoreAnswerGroupProps } from '@ds/core';
import { AnswerOption } from '../AnswerOption/AnswerOption.tsx';
import { pictureSizeIn } from '../AnswerOption/picture-size.ts';
import { useTokens } from '../AppProvider/context.ts';
import { RowContext, useContainer, useWideItem } from '../internal/container.tsx';
import { useInterrupt } from '../internal/interrupt.tsx';
import { useMoves } from '../internal/moving.tsx';
import type { NativeProps } from '../internal/native-props.ts';
import { PictureContext } from '../internal/picture.ts';
import { SettledContext } from '../internal/settled.ts';
import { useTextScale } from '../internal/text-scale.ts';

export interface AnswerGroupProps extends CoreAnswerGroupProps, NativeProps {}

export function AnswerGroup({ label, lang = 'en', options, flow: shared, onChoose, onResult, answer, hasHint, hintAfter, revealAfter, layout = 'list', size, testID, style, ref }: AnswerGroupProps) {
  const messages = useMessages(AnswerGroupTexts);
  const t = useTokens();
  const own = useAnswerFlow({ answer, hasHint, hintAfter, revealAfter, onChoose, onResult });
  const flow = shared ?? own;
  const { width, onLayout } = useContainer();
  // Izgara gözünde ve satırda şıklar yerlerini doldurur, yazıları kadar daralmaz.
  const wideItem = useWideItem();
  // Soru değişince şıklar yeniden doğar ve birlikte belirir: önceki sorunun rengi yeni şıkkın üstünde sönmez.
  const [turn] = useFresh([label, ...options.map((option) => option.value).sort()].join('|'));
  const { arriving } = useMoves('still');
  useInterrupt(flow.feedback !== null && !flow.settled, flow.settle);

  // Kutular eşit genişlikte: sığdığı kadar yan yana, kalanı alt satıra. Son satırdaki kutu uzamaz.
  // Köşedeki işaret kartın üstünden taşar: üstteki sırayla arasında boşluk kalsın diye ızgaranın arası geniştir.
  const gap = t.space.sm;
  // Sütun yazıyla birlikte genişler: büyük yazıda kelime bölünmez, kartlar tek sütuna iner.
  const grown = useTextScale(t.answerOption.type.fontSize);
  const least = t.answerOption.tileMin * Math.max(1, grown);
  // Dört kart ya ikişer durur ya tek sıra: üç kartın altında tek başına bir kart kalmaz.
  const most = options.length === 4 && width !== null && width < t.answerOption.row ? 2 : options.length;
  const columns = width === null ? 0 : Math.min(most, Math.max(1, Math.floor((width + gap) / (least + gap))));
  const side = columns ? Math.floor((width! - gap * (columns - 1)) / columns) : null;
  const tile = side === null ? { flexGrow: 1, flexBasis: least } : { width: side };
  const picture = side === null ? null : pictureSizeIn(side - 2 * t.answerOption.padding, t.answerOption);
  // Kalan yeri şıklar paylaşır.
  const fills = size === 'fill';
  return (
    // Şıklar birlikte belirir, teker teker gelmez: hepsi aynı anda okunabilmeli.
    <Animated.View key={turn} ref={ref as never} testID={testID} role="radiogroup" aria-label={label} accessibilityLanguage={lang} accessibilityHint={messages.keyboard} onLayout={onLayout} style={[{ gap }, layout === 'grid' && styles.grid, wideItem, fills && styles.fills, arriving, style]}>
      <SettledContext value={flow.feedback !== null && flow.settled}>
        <PictureContext value={picture}>
          {/* Şıkların yerini grup verir: grubun durduğu göze göre genişlemezler. */}
          <RowContext value={false}>
            {options.map((option) => {
              const { status, isOpen } = flow.option(option.value);
              return <AnswerOption key={option.value} {...option} size={size} layout={layout} status={status} onChoose={isOpen ? flow.choose : undefined} style={layout === 'grid' ? tile : fills && styles.share} />;
            })}
          </RowContext>
        </PictureContext>
      </SettledContext>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  fills: { flexGrow: 1, alignContent: 'stretch' },
  share: { flexGrow: 1 },
});
