import { use } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { AnswerOptionTexts, useMessages, type AnswerOptionProps as CoreAnswerOptionProps } from '@tofygo/core';
import { wordSources } from '@tofygo/art/native';
import { CheckIcon, NotYetIcon } from '@tofygo/icons';
import { useTokens } from '../TofyProvider/context.ts';
import { imageSource } from '../internal/image-source.ts';
import { Mark } from '../internal/Mark.tsx';
import { animate, fade, transition } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { PressBox } from '../internal/press.tsx';
import { SettledContext } from '../internal/settled.ts';
import { StateLayer } from '../internal/StateLayer.tsx';

export interface AnswerOptionProps extends CoreAnswerOptionProps, NativeProps {}

export function AnswerOption({ value, label, status = 'idle', onChoose, word, source, size = 'lg', layout = 'list', lang = 'en', testID, style, ref }: AnswerOptionProps) {
  const messages = useMessages(AnswerOptionTexts);
  const t = useTokens();
  const settled = use(SettledContext);
  const token = t.answerOption;
  const grid = layout === 'grid';
  const open = status === 'idle' && onChoose !== undefined;
  const found = status === 'correct' || status === 'revealed';
  const missed = status === 'not-yet';
  const line = t.lineWidth.control;
  const state =
    status === 'selected'
      ? { fill: token.fill.selected, border: token.border.selected, line: t.lineWidth.selected }
      : missed
        ? { fill: token.fill.notYet, border: token.border.notYet, line }
        : { fill: token.fill.correct, border: token.border.correct, line };
  const delay = t.delay.answer;

  // Sonucun yeri baştan ayrılır, kutu uzamaz. Sonuç yokken resim ve yazı ortada durur, sonuç gelince yukarı çıkıp yer açar.
  const rest = grid && status === 'idle' ? (t.size.icon.sm + token.gap + token.paddingBlock - token.padding) / 2 : 0;
  const lift = grid && [{ transform: [{ translateY: rest }] }, !settled && transition(t.motion.lift, 'transform')];
  const picture = grid ? token.pictureSize : token.artSize;
  const image = source !== undefined ? imageSource(source) : word && wordSources[word];

  return (
    <PressBox
      ref={ref}
      testID={testID}
      role="radio"
      aria-checked={found || status === 'selected'}
      onPress={() => onChoose?.(value)}
      inactive={!open}
      sound="select"
      pressedFill={token.fill.pressed}
      radius={token.radius}
      line={line}
      touch={{ height: token.height[size] }}
      style={[
        styles.box,
        {
          gap: token.gap,
          minHeight: token.height[size],
          paddingHorizontal: token.padding - line,
          paddingTop: (grid ? token.padding : token.paddingBlock) - line,
          paddingBottom: token.paddingBlock - line,
          borderWidth: line,
          borderColor: status === 'disabled' ? token.border.disabled : token.border.default,
          backgroundColor: status === 'disabled' ? token.fill.disabled : token.fill.default,
        },
        grid && styles.tile,
        style,
      ]}
    >
      <StateLayer visible={status !== 'idle' && status !== 'disabled'} {...state} radius={token.radius} boxLine={line} settled={settled} />
      {image && (
        <Animated.View style={lift}>
          <Image source={image} style={{ width: picture, height: picture, maxWidth: '100%' }} resizeMode="contain" accessible={false} />
        </Animated.View>
      )}
      <Animated.View style={[grid ? styles.caption : styles.label, lift]}>
        <Text accessibilityLanguage={lang} style={[token.type, { color: t.text.default }, grid && styles.center]}>
          {label}
        </Text>
      </Animated.View>
      <View style={[styles.result, { gap: token.gap }, grid && { minHeight: t.size.icon.sm }]}>
        {status !== 'idle' && (
          <Animated.View key={status} style={[styles.word, !settled && animate([fade, t.motion.fade, { delay }])]}>
            <Text style={[t.type.helperStrong, { color: t.text.default }]}>{messages[status]}</Text>
          </Animated.View>
        )}
        {found && <Mark icon={CheckIcon} visible tone="correct" delay={delay} settled={settled} />}
        {missed && <Mark icon={NotYetIcon} visible tone="not-yet" turn delay={delay} settled={settled} />}
      </View>
    </PressBox>
  );
}

const styles = StyleSheet.create({
  box: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', alignContent: 'center' },
  tile: { flexDirection: 'column', flexWrap: 'nowrap', justifyContent: 'flex-start' },
  // Daralabilseydi Yoga tabanını 0 sayar, sonuç alta inmek yerine yazıyı ezerdi.
  // token-dışı: web'deki `5ch`in karşılığı, ikonun yanında en az bu kadar yazı kalır
  label: { flexGrow: 1, flexShrink: 0, flexBasis: 72, maxWidth: '100%' },
  caption: { flexShrink: 1, maxWidth: '100%' },
  center: { textAlign: 'center' },
  result: { flexDirection: 'row', alignItems: 'center', maxWidth: '100%' },
  word: { flexShrink: 1 },
});
