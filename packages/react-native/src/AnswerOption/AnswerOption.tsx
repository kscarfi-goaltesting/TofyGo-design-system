import { use, useState } from 'react';
import { Image, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { AnswerOptionTexts, letterWidth, longestWord, useMessages, type AnswerOptionProps as CoreAnswerOptionProps } from '@ds/core';
import { wordSources } from '@ds/art/native';
import { CheckIcon, NotYetIcon } from '@ds/icons';
import { useShort, useWideItem } from '../internal/container.tsx';
import { imageSource } from '../internal/image-source.ts';
import { Lit, useLitTokens } from '../internal/lit.tsx';
import { Mark } from '../internal/Mark.tsx';
import { animate, fade } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { PictureContext } from '../internal/picture.ts';
import { PressBox } from '../internal/press.tsx';
import { useFilled } from '../internal/room.tsx';
import { SettledContext } from '../internal/settled.ts';
import { StateLayer } from '../internal/StateLayer.tsx';
import { useTextScale } from '../internal/text-scale.ts';
import { FaceBadge } from '../internal/word-face.tsx';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden.tsx';
import { pictureSizeIn } from './picture-size.ts';

export interface AnswerOptionProps extends CoreAnswerOptionProps, NativeProps {}

// token-dışı: web'deki `5ch`in karşılığı, ikonun yanında en az bu kadar yazı kalır
const LABEL = 72;

export function AnswerOption({ value, label, status = 'idle', onChoose, word, source, size = 'lg', layout = 'list', lang = 'en', testID, style, ref }: AnswerOptionProps) {
  const messages = useMessages(AnswerOptionTexts);
  const found = status === 'correct' || status === 'revealed';
  const missed = status === 'not-yet';
  const t = useLitTokens(found || missed);
  const settled = use(SettledContext);
  const token = t.answerOption;
  const grown = useTextScale(token.type.fontSize);
  const grid = layout === 'grid';
  const open = status === 'idle' && onChoose !== undefined;
  const line = t.lineWidth.control;
  // Kısa ekranda bütün şıklar sığsın diye alçalır.
  const screen = useWindowDimensions().height;
  const tall = size === 'fill' ? token.height.fill : Math.min(token.height[size], Math.max(token.height[size === 'xl' ? 'shortXl' : 'shortLg'], token.heightShare[size] * screen));
  const state =
    status === 'selected'
      ? { fill: token.fill.selected, border: token.border.selected, line: t.lineWidth.selected }
      : missed
        ? { fill: token.fill.notYet, border: token.border.notYet, line }
        : { fill: token.fill.correct, border: token.border.correct, line };
  const delay = t.delay.answer;

  // Satırda ve ızgara gözünde kart yerini doldurur, yazısı kadar daralmaz.
  const wideItem = useWideItem();
  // Çizimin enini grup verir. Tek başına duran kart kendini ölçer: iç genişliği yazısının satırıdır.
  const given = use(PictureContext);
  const [room, setRoom] = useState(0);
  const image = source !== undefined ? imageSource(source) : word && wordSources[word];
  // Yatay telefon: çizim kelimenin yanına geçer, iki sıra kart ilk ekrana sığar. Uzun kelime altına iner, bölünmez.
  const lying = useShort() && grid && image !== undefined;
  // Boyu kabından gelen kart: kelimeden kalan yer çizimindir.
  const fills = size === 'fill' && grid && !lying;
  const { width: across = token.pictureWide, height = 0, ref: place, onLayout } = useFilled(fills);
  const most = Math.min(across, token.pictureWide);
  const picture = fills ? Math.max(token.pictureLeast, Math.min(height, most)) : lying ? token.pictureLeast : grid ? (given ?? pictureSizeIn(room, token)) : token.artSize;

  return (
    <PressBox
      ref={ref}
      testID={testID}
      role="radio"
      // Uygulamanın açtığı cevabı çocuk seçmedi: seçili sayılmaz, "This one" sözü yeter.
      aria-checked={status === 'correct' || status === 'selected'}
      accessibilityLanguage={lang}
      onPress={() => onChoose?.(value)}
      inactive={!open}
      moment="select"
      pressedFill={token.fill.pressed}
      radius={token.radius}
      line={line}
      touch={{ height: tall, reach: token.reach }}
      style={[
        styles.box,
        {
          gap: token.gap,
          minHeight: tall,
          paddingHorizontal: token.padding - line,
          paddingVertical: (grid && !lying ? token.picturePadding : token.paddingBlock) - line,
          paddingBottom: (fills ? t.inner.md : grid && !lying ? token.picturePadding : token.paddingBlock) - line,
          borderWidth: line,
          borderColor: status === 'disabled' ? token.border.disabled : token.border.default,
          backgroundColor: status === 'disabled' ? token.fill.disabled : token.fill.default,
        },
        lying ? styles.top : grid && [styles.tile, image !== undefined && !fills && styles.top],
        wideItem,
        style,
      ]}
    >
      <Lit on={found || missed}>
        <StateLayer visible={status !== 'idle' && status !== 'disabled'} {...state} radius={token.radius} boxLine={line} settled={settled} />
        {image && (
          // Bekleyen kart renksizdir: çizim renkli bir lekenin üstünde durur, krem parçaları silinmez.
          <View ref={place} onLayout={onLayout} style={[styles.art, fills && [styles.rest, { minHeight: token.pictureLeast, maxHeight: most }]]}>
            {/* Ölçülen kutuyu çizim uzatmaz: yer daralınca kutu da daralır. */}
            <View style={[fills && styles.free, source === undefined && !found && !missed && { borderRadius: t.radius.full, backgroundColor: t.surface.picture }]}>
              <Image source={image} style={{ width: picture, height: picture, maxWidth: '100%' }} resizeMode="contain" accessible={false} />
            </View>
          </View>
        )}
        {/* Sonuç yazının yanına sığmazsa alta iner, uzun kelime onun için bölünmez. */}
        <View
          onLayout={grid && given === null ? ({ nativeEvent }) => setRoom(nativeEvent.layout.width) : undefined}
          style={lying ? styles.word : grid ? styles.caption : [styles.label, { width: Math.max(LABEL, longestWord(label) * letterWidth * token.type.fontSize) * grown }]}
        >
          <Text accessibilityLanguage={lang} style={[token.type, { color: t.text.default }, grid && !lying && styles.center]}>
            {label}
          </Text>
        </View>
        {grid ? (
          // Resim ve kelime yerinden oynamaz: sonuç öbür kartlardaki gibi köşeye basılır.
          status !== 'idle' && (
            <>
              <VisuallyHidden>{messages[status]}</VisuallyHidden>
              <FaceBadge status={status === 'revealed' ? 'correct' : status} label={messages[status]} plain={status === 'selected' || status === 'disabled'} delay={delay} />
            </>
          )
        ) : (
          <View style={[styles.result, { gap: token.gap }]}>
            {status !== 'idle' && (
              <Animated.View key={status} style={[styles.word, !settled && animate([fade, t.motion.fade, { delay }])]}>
                <Text style={[t.type.helperStrong, { color: t.text.default }]}>{messages[status]}</Text>
              </Animated.View>
            )}
            {found && <Mark icon={CheckIcon} visible tone="correct" delay={delay} settled={settled} />}
            {missed && <Mark icon={NotYetIcon} visible tone="not-yet" turn delay={delay} settled={settled} />}
          </View>
        )}
      </Lit>
    </PressBox>
  );
}

const styles = StyleSheet.create({
  box: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', alignContent: 'center' },
  // Çizim ve kelime ortada durur, sonuç gelince ikisi de kıpırdamaz.
  tile: { flexDirection: 'column', flexWrap: 'nowrap', justifyContent: 'center' },
  // Aynı sıradaki çizimler hizalı durur: yazısı kısa kartta boşluk altta kalır.
  top: { justifyContent: 'flex-start' },
  // Daralabilseydi Yoga tabanını 0 sayar, sonuç alta inmek yerine yazıyı ezerdi.
  label: { flexGrow: 1, flexShrink: 0, maxWidth: '100%' },
  caption: { alignSelf: 'stretch', flexShrink: 1 },
  center: { textAlign: 'center' },
  result: { flexDirection: 'row', alignItems: 'center', maxWidth: '100%' },
  art: { maxWidth: '100%' },
  rest: { flexGrow: 1, alignSelf: 'stretch', alignItems: 'center', justifyContent: 'center' },
  free: { position: 'absolute' },
  word: { flexShrink: 1 },
});
