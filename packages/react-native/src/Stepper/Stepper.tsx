import { Fragment } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { StepperTexts, stepState, useMessages, warnOnce, type StepperProps as CoreStepperProps, type StepState } from '@ds/core';
import { CheckIcon } from '@ds/icons';
import { useTokens } from '../AppProvider/context.ts';
import { ContainerScope, equalPart, useContainer, useWideItem } from '../internal/container.tsx';
import { InkContext } from '../internal/ink.ts';
import { Mark } from '../internal/Mark.tsx';
import { transition } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { StateLayer } from '../internal/StateLayer.tsx';
import { useTextScale } from '../internal/text-scale.ts';

export interface StepperProps extends CoreStepperProps, NativeProps {}
type Size = NonNullable<StepperProps['size']>;

/** Adımın dairesi: sayı, bitince üstüne gelen dolgu ve tik. */
function Circle({ number, state, size }: { number: number; state: StepState; size: Size }) {
  const t = useTokens();
  const token = t.stepper;
  const grown = useTextScale(token.number[size].lineHeight);
  const current = state === 'current';
  const line = current ? t.lineWidth.selected : t.lineWidth.control;
  // Eni de boyu da yazıyla birlikte büyür: büyük yazıda daire ovalleşmez.
  const side = Math.max(token.circle[size], token.number[size].lineHeight * grown + line * 2);
  return (
    <View style={[styles.circle, { minWidth: side, minHeight: side, borderRadius: t.radius.full, borderWidth: line, borderColor: current ? token.border.current : token.border.ahead, backgroundColor: current ? token.fill.current : token.fill.ahead }]}>
      <Text style={[token.number[size], styles.number, { color: current ? token.ink.current : token.ink.ahead }]}>{number}</Text>
      <StateLayer visible={state === 'done'} fill={token.fill.done} border={token.fill.done} line={line} radius={t.radius.full} boxLine={line} />
      <View style={styles.mark}>
        <InkContext value={token.mark}>
          <Mark icon={CheckIcon} visible={state === 'done'} />
        </InkContext>
      </View>
    </View>
  );
}

/** Daireler üstte bir sırada, adları altta. Yalnızca bulunulan adımın adı yazar, öbürlerini ekran okuyucu okur; kendi eni yeterse hepsininki yazar. */
export function Stepper({ label, steps, current, done, orientation = 'horizontal', size = 'md', testID, style, ref }: StepperProps) {
  const messages = useMessages(StepperTexts);
  const t = useTokens();
  const wideItem = useWideItem();
  const { reached, onLayout } = useContainer();
  const vertical = orientation === 'vertical';
  /** Bütün adlar yazar: geniş kapta ve dikey dizide. */
  const wide = vertical || reached.includes('md');
  const grown = useTextScale(t.stepper.label[size].lineHeight);
  const token = t.stepper;
  const found = steps.findIndex((step) => step.id === current);
  if (found === -1 && !done) warnOnce(`stepper:${current}`, `Stepper: "${current}" adımlar arasında yok.`);
  const at = done ? steps.length : Math.max(0, found);
  const shown = Math.min(at, steps.length - 1);
  const spoken = (index: number) => [messages.position(index + 1, steps.length), steps[index]!.label, steps[index]!.description, messages[stepState(index, at)]].filter(Boolean).join(', ');

  const words = (index: number) => {
    const step = steps[index]!;
    return (
      <View style={{ gap: token.textGap }} aria-hidden>
        {!wide && <Text style={[token.position, { color: token.text.description }]}>{done ? messages.done : messages.position(index + 1, steps.length)}</Text>}
        <Text style={[token.label[size], { color: wide && stepState(index, at) === 'ahead' ? token.text.ahead : token.text.label }]}>{step.label}</Text>
        {step.description && <Text style={[token.description, { color: token.text.description }]}>{step.description}</Text>}
      </View>
    );
  };
  // Boş çizginin dolgusu bir piksel fazla çekilir: kesirli genişlikte başında ince bir dolu çizgi kalırdı.
  const line = (filled: boolean) => (
    <View style={[styles.line, { height: token.line, marginHorizontal: token.gap, borderRadius: t.radius.bar, backgroundColor: token.lineColor.empty }]}>
      <Animated.View style={[styles.fill, { borderRadius: t.radius.bar, backgroundColor: token.lineColor.full, transform: [{ translateX: filled ? '0%' : '-100%' }, { translateX: filled ? 0 : -1 }] }, transition(t.motion.progress, 'transform')]} />
    </View>
  );
  if (vertical)
    return (
      <View ref={ref} testID={testID} role="list" aria-label={label} style={[wideItem, style]}>
        {steps.map((step, index) => {
          const state = stepState(index, at);
          const last = index === steps.length - 1;
          return (
            <View key={step.id} role="listitem" accessible aria-label={spoken(index)} style={[styles.beside, { gap: token.sideGap }]}>
              <View style={styles.pole}>
                <Circle number={index + 1} state={state} size={size} />
                {!last && (
                  <View style={[styles.drop, { width: token.line, minHeight: token.stepGap, marginVertical: token.gap, borderRadius: t.radius.bar, backgroundColor: token.lineColor.empty }]}>
                    <Animated.View style={[styles.poured, { borderRadius: t.radius.bar, backgroundColor: token.lineColor.full, transform: [{ translateY: state === 'done' ? '0%' : '-100%' }, { translateY: state === 'done' ? 0 : -1 }] }, transition(t.motion.progress, 'transform')]} />
                  </View>
                )}
              </View>
              {/* Adın ilk satırı dairesiyle ortalanır. */}
              <View style={[styles.words, { paddingTop: Math.max(0, (token.circle[size] - token.label[size].lineHeight * grown) / 2), paddingBottom: last ? 0 : token.stepGap }]}>{words(index)}</View>
            </View>
          );
        })}
      </View>
    );
  return (
    <View ref={ref} testID={testID} role="list" aria-label={label} onLayout={onLayout} style={[wideItem, style]}>
      <ContainerScope reached={reached}>
        <View style={[styles.row, { gap: wide ? 0 : undefined }]}>
          {steps.map((step, index) => {
            const state = stepState(index, at);
            const last = index === steps.length - 1;
            return (
              <Fragment key={step.id}>
                <View role="listitem" accessible aria-label={spoken(index)} style={wide ? [styles.column, { gap: token.gap }] : styles.dot}>
                  <View style={styles.rail}>
                    <Circle number={index + 1} state={state} size={size} />
                    {wide && !last && line(state === 'done')}
                  </View>
                  {wide && <View style={{ paddingEnd: t.space.sm }}>{words(index)}</View>}
                </View>
                {!wide && !last && line(state === 'done')}
              </Fragment>
            );
          })}
        </View>
        {!wide && steps[shown] && <View style={{ marginTop: token.gap }}>{words(shown)}</View>}
      </ContainerScope>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  column: { ...equalPart, alignSelf: 'flex-start' },
  rail: { flexDirection: 'row', alignItems: 'center' },
  dot: { flexShrink: 0 },
  beside: { flexDirection: 'row' },
  pole: { flexShrink: 0, alignItems: 'center' },
  drop: { flexGrow: 1, overflow: 'hidden' },
  words: { flex: 1, minWidth: 0 },
  circle: { alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  number: { fontVariant: ['tabular-nums'] },
  mark: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center' },
  line: { flex: 1, overflow: 'hidden' },
  fill: { height: '100%' },
  // Boyunu adımın yüksekliğinden alır. `height: '100%'` olsaydı telefon onu ekranın boyu sayar, adımların arası ekran kadar açılırdı.
  poured: { ...StyleSheet.absoluteFill },
});
