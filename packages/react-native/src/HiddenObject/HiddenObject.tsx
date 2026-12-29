import { use, useEffect, useRef, useState } from 'react';
import { Image, Pressable, StyleSheet, Text, useWindowDimensions, View, type GestureResponderEvent, type HostInstance, type ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';
import { sceneAspectRatio } from '@ds/art';
import { sceneSources } from '@ds/art/native';
import { hasCharacter } from '@ds/brand';
import { guestSpot, HiddenObjectTexts, PlayerContext, sceneBox, sceneHit, useHiddenObjects, useMessages, useMoment, type HiddenObjectProps as CoreHiddenObjectProps } from '@ds/core';
import { CheckIcon, LightbulbIcon, SearchIcon } from '@ds/icons';
import { characterFrame as frame, characterMotions } from '@ds/motion';
import type { Tokens } from '@ds/tokens/native';
import { Icon } from '../Icon/Icon.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { CharacterStage } from '../CharacterStage/CharacterStage.tsx';
import { announce } from '../internal/announce.ts';
import { useShort, useUpTo } from '../internal/container.tsx';
import { imageSource } from '../internal/image-source.ts';
import { InkContext } from '../internal/ink.ts';
import { useLitTokens } from '../internal/lit.tsx';
import { animate, fade, settleFrom, type Keyframes } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { EmblemPrint } from '../internal/emblem.tsx';
import { PressBox, pressedState } from '../internal/press.tsx';
import { PressedPartContext } from '../internal/screen.ts';
import { StateLayer } from '../internal/StateLayer.tsx';
import { fromTokens } from '../internal/styles.ts';
import { stampIn } from '../internal/word-face.tsx';

export interface HiddenObjectProps extends CoreHiddenObjectProps, NativeProps {}

interface ItemProps {
  text: string;
  /** Okuyucunun duyduğu ad. */
  name: string;
  status: 'hidden' | 'target' | 'hint' | 'found';
  onPress: () => void;
}

function Item({ text, name, status, onPress }: ItemProps) {
  const t = useLitTokens(status === 'hint' || status === 'found');
  const token = t.hiddenObject.item;
  const line = t.lineWidth.control;
  const key = status === 'hidden' ? 'target' : status;
  const ink = t.hiddenObject.text;
  return (
    <PressBox
      onPress={onPress}
      inactive={status === 'found'}
      moment={status === 'hint' ? null : status === 'target' ? 'hint' : 'select'}
      pressedFill={token.fill.pressed}
      radius={token.radius}
      line={line}
      aria-label={name}
      accessibilityLanguage={name === text ? 'en' : undefined}
      {...pressedState(status === 'target' || status === 'hint' || undefined)}
      style={[styles.item, { gap: token.iconGap, minHeight: token.height, paddingHorizontal: token.paddingX - line, borderWidth: line, borderColor: token.border.default, backgroundColor: token.fill.default }]}
    >
      <StateLayer visible={status !== 'hidden'} fill={token.fill[key]} border={token.border[key]} line={t.lineWidth.selected} radius={token.radius} boxLine={line} />
      <InkContext value={ink}>
        <Icon icon={status === 'found' ? CheckIcon : status === 'hint' ? LightbulbIcon : SearchIcon} tone="inherit" />
      </InkContext>
      <Text accessibilityLanguage="en" style={[token.type, styles.shrink, { color: ink }]}>
        {text}
      </Text>
    </PressBox>
  );
}

const footprint = fromTokens((t: Tokens): Keyframes => ({
  '0%': { opacity: 0, transform: [{ scale: t.scale.mark }] },
  '25%': { opacity: 1, transform: [{ scale: 1 }] },
  '60%': { opacity: 1, transform: [{ scale: 1 }] },
  '100%': { opacity: 0, transform: [{ scale: 1 }] },
}));

export function HiddenObject({ label, scene, source, alt, objects, onFound, onDone, testID, style, ref }: HiddenObjectProps) {
  const messages = useMessages(HiddenObjectTexts);
  const t = useTokens();
  const token = t.hiddenObject;
  const upTo = useUpTo(token.maxWidth);
  const { ring, mark } = token;
  const beside = useShort();
  const window = useWindowDimensions();
  const moment = useMoment();
  const pressedPart = use(PressedPartContext);
  const stage = useRef<HostInstance>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  /** Sevinen karakterin yeri. Cümle değişse de o hareketini bitirir. */
  const [guest, setGuest] = useState<{ spot: ViewStyle; playing: boolean } | null>(null);
  const [trace, setTrace] = useState<{ key: number; x: number; y: number } | null>(null);
  const textOf = (object: string | null) => objects.find((item) => item.id === object)?.text ?? '';
  const game = useHiddenObjects({
    ids: objects.map((object) => object.id),
    onFound: (object) => {
      moment('object-found');
      if (hasCharacter) welcome();
      onFound?.(object);
    },
    onDone,
  });
  const { target, hinted, done, cheer } = game;
  const here = guest && (guest.playing || cheer !== null || done) ? guest : null;

  const sizes = { ...size, touch: t.size.touch, edge: mark.offset };
  /** Ekrandaki karakter yerini değiştirmez: orası aranan nesnelerin hepsine açıktır. */
  const welcome = () => {
    const spot = here?.spot ?? guestSpot(objects.filter(({ id }) => !game.found.includes(id)), sizes, { ...token.character, frame, trim: characterMotions.found.trim });
    setGuest(spot ? { spot, playing: true } : null);
  };
  // Yer parmağın değdiği andan alınır: `onPress` olayı onu her platformda taşımaz.
  const point = useRef({ x: 0, y: 0 });
  const down = ({ nativeEvent: { locationX: x, locationY: y } }: GestureResponderEvent) => {
    point.current = { x, y };
  };
  const touch = () => {
    const { x, y } = point.current;
    // Oyun bitince gelen çubuk için ekran parmağın yerini değil resmin bütününü görünür tutar.
    if (pressedPart) pressedPart.current = { box: stage.current };
    const hit = sceneHit(objects, { x, y }, sizes);
    if (hit === undefined) setTrace((held) => ({ key: (held?.key ?? 0) + 1, x, y }));
    game.tap(hit);
  };

  const line = cheer ? messages.found(textOf(cheer)) : done ? messages.done : hinted === target ? messages.hint(textOf(target)) : messages.find(textOf(target));
  const shown = useRef(false);
  useEffect(() => {
    if (shown.current) announce(line);
    shown.current = true;
  }, [line]);

  const picture = source !== undefined ? imageSource(source) : scene && sceneSources[scene];
  return (
    <View ref={ref} testID={testID} role="group" aria-label={label} style={[upTo, { gap: token.gap }, beside && styles.beside, style]}>
      {/* Yatay telefon: cümle ve kelimeler resmin yanına geçer, oyun ilk ekranda kalır. */}
      <View style={[styles.stage, beside && [styles.start, { width: token.tallest * window.height * sceneAspectRatio }]]}>
        {/* Sahneye parmakla dokunulur. Klavye ve ekran okuyucu aynı işi listeden yapar. */}
        <Pressable ref={stage} android_disableSound accessible={false} focusable={false} testID="scene" onPressIn={down} onPress={touch} onLayout={({ nativeEvent: { layout } }) => setSize(layout)} style={[styles.scene, { aspectRatio: sceneAspectRatio, borderRadius: token.radius }]}>
          {/* Çocukları dokunuş almaz: yer hep sahneye göre ölçülür. */}
          <View style={styles.layer}>
            {picture && <Image source={picture} accessible role="img" aria-label={alt} style={styles.picture} resizeMode="cover" fadeDuration={0} />}
            {size.width > 0 &&
              objects.map((object) => {
                const status = game.status(object.id);
                if (status === 'hidden') return null;
                const box = sceneBox(object, sizes);
                return (
                  <View key={object.id + status} aria-hidden style={[styles.spot, { left: box.x - box.width / 2, top: box.y - box.height / 2, width: box.width, height: box.height }]}>
                    <Animated.View
                      style={[
                        StyleSheet.absoluteFill,
                        { borderWidth: ring.line, borderColor: ring.outline, borderRadius: ring.radius + ring.gap },
                        animate([settleFrom(t.scale.lifted), t.motion.place], [fade, t.motion.fade]),
                      ]}
                    >
                      <View style={[StyleSheet.absoluteFill, { borderWidth: ring.line, borderColor: ring[status], borderRadius: ring.radius }]} />
                    </Animated.View>
                    {status === 'found' && (
                      <Animated.View
                        style={[
                          styles.mark,
                          styles.free,
                          { bottom: -mark.offset, end: -mark.offset, width: mark.size, height: mark.size, borderRadius: t.radius.full, backgroundColor: mark.fill },
                          animate([stampIn(t), t.motion.check, { delay: t.delay.answer }], [fade, t.motion.fade, { delay: t.delay.answer }]),
                        ]}
                      >
                        <InkContext value={mark.icon}>
                          <Icon icon={CheckIcon} size="sm" tone="inherit" />
                        </InkContext>
                      </Animated.View>
                    )}
                  </View>
                );
              })}
            {/* Boş yere dokunan parmak bir iz bırakır, iz silinir. */}
            {trace && (
              <Animated.View
                key={trace.key}
                aria-hidden
                style={[
                  styles.mark,
                  styles.free,
                  { left: trace.x - token.trace.size / 2, top: trace.y - token.trace.size / 2, width: token.trace.size, height: token.trace.size, borderRadius: t.radius.full, backgroundColor: token.trace.fill, opacity: t.opacity.hidden },
                  animate([footprint(t), t.motion.icon]),
                ]}
              >
                <EmblemPrint size={token.trace.emblem} color={token.trace.ink} />
              </Animated.View>
            )}
          </View>
        </Pressable>
        {here && (
          // Bulunan nesnenin sesi çalar, karakter susar.
          <PlayerContext value={null}>
            {/* Resmin alt kenarına basar, yer istemez. Dokunuş altındaki sahneye geçer. */}
            <CharacterStage size="sm" motion="found" grounded playKey={game.found.length} alt="" onEnd={() => setGuest((held) => held && { ...held, playing: false })} style={[styles.guest, here.spot]} />
          </PlayerContext>
        )}
      </View>
      {/* Kelimeler alta yaslanır, cümle uzayınca oynamaz. */}
      <View style={[{ gap: token.gap }, beside && [styles.aside, { width: token.aside }]]}>
        <View>
          <Animated.Text key={line} style={[token.prompt, { color: token.text }, animate([fade, t.motion.fade])]}>
            {line}
          </Animated.Text>
          {/* Oyun bitince yeri durur: kelimeler yukarı kaymaz. */}
          <Text aria-hidden={done} style={[token.remaining, { color: token.text }, done && styles.over]}>
            {messages.remaining(game.remaining)}
          </Text>
        </View>
        <View role="list" aria-label={messages.list} style={[styles.list, { gap: token.item.gap }]}>
          {objects.map((object) => {
            const held = game.status(object.id);
            const status = held === 'hidden' && object.id === target ? 'target' : held;
            return (
              <View key={object.id} role="listitem" style={styles.entry}>
                <Item
                  text={object.text}
                  name={status === 'found' ? messages.found(object.text) : status === 'hint' ? messages.hint(object.text) : object.text}
                  status={status}
                  onPress={() => (status === 'hint' ? game.tap(object.id) : status === 'target' ? game.hint() : game.aim(object.id))}
                />
              </View>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  scene: { width: '100%', overflow: 'hidden' },
  layer: { ...StyleSheet.absoluteFill, pointerEvents: 'none' },
  picture: { width: '100%', height: '100%' },
  spot: { position: 'absolute', alignItems: 'center', justifyContent: 'center' },
  mark: { alignItems: 'center', justifyContent: 'center' },
  free: { position: 'absolute' },
  beside: { flexDirection: 'row' },
  /** Karakterin saydam payı resmin dışına taşar, burada kesilir. */
  stage: { overflow: 'hidden' },
  start: { flexShrink: 1, alignSelf: 'flex-start' },
  aside: { flexGrow: 1, justifyContent: 'space-between' },
  guest: { position: 'absolute', bottom: 0, pointerEvents: 'none' },
  over: { opacity: 0 },
  shrink: { flexShrink: 1 },
  list: { flexDirection: 'row', flexWrap: 'wrap' },
  entry: { maxWidth: '100%' },
  item: { flexDirection: 'row', alignItems: 'center' },
});
