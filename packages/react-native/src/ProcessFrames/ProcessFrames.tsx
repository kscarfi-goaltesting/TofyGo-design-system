import { useRef, useState, type ReactNode } from 'react';
import { StyleSheet, Text, View, type LayoutRectangle } from 'react-native';
import { GestureDetector, GestureHandlerRootView, usePanGesture } from 'react-native-gesture-handler';
import Animated, { Easing, LinearTransition, useAnimatedStyle, useSharedValue, type SharedValue } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { letterWidth, longestWord, ProcessFramesTexts, useCarried, useFrameOrder, useMessages, useMoment, type ProcessFrame, type ProcessFramesProps as CoreProcessFramesProps, type ProcessFramesSize } from '@ds/core';
import { ArrowDownIcon, ArrowLeftIcon, ArrowRightIcon, ArrowUpIcon } from '@ds/icons';
import type { Tokens } from '@ds/tokens/native';
import { IconButton } from '../IconButton/IconButton.tsx';
import { useReducedMotion, useTokens } from '../AppProvider/context.ts';
import { announce, useAnnounce } from '../internal/announce.ts';
import { ContainerScope, useContainer, useUpTo } from '../internal/container.tsx';
import { Lit } from '../internal/lit.tsx';
import { animate, transition, type Keyframes } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { Picture } from '../internal/picture.tsx';
import { StateLayer } from '../internal/StateLayer.tsx';
import { fromTokens } from '../internal/styles.ts';
import { useTextScale } from '../internal/text-scale.ts';
import { FaceBadge, faceState, pat } from '../internal/word-face.tsx';

export interface ProcessFramesProps extends CoreProcessFramesProps, NativeProps {}

/** Kart bu kadar basılı tutulunca kalkar, milisaniye. Kısa dokunuş ekranı kaydırır. */
const HOLD = 200;

/** Şeritte yan yana duran kart sayısı. Dörtten çoğu iki sıraya bölünür, butonlar sıkışmaz. */
const across = (count: number) => (count <= 4 ? count : Math.ceil(count / 2));
const nameOf = (frame: ProcessFrame) => frame.caption ?? frame.alt;

export function ProcessFrames({ size = 'md', testID, style, ref, ...props }: ProcessFramesProps) {
  const t = useTokens();
  const upTo = useUpTo(t.processFrames.width[size]);
  const { reached, width, onLayout } = useContainer();
  const strip = reached.includes('md');
  const { gap, least, caption } = t.processFrames;
  const grown = useTextScale(caption.fontSize);
  // Sütun yazıyla birlikte genişler: büyük yazıda kelime bölünmez, kareler alt alta iner.
  const fits = width === null ? Infinity : Math.max(1, Math.floor((width + gap) / (least * grown + gap)));
  const columns = Math.min(fits, strip ? across(props.frames.length) : props.answer || (size === 'lg' && !reached.includes('sm')) ? 1 : 2);
  // Yüzde ile boşluk toplanamaz: sütunun eni ölçülen kaptan hesaplanır.
  const column = columns === 1 ? ('100%' as const) : width === null ? `${Math.floor(94 / columns)}%` as const : Math.floor((width - gap * (columns - 1)) / columns);
  const Content = props.answer ? Order : Steps;
  return (
    <View ref={ref} testID={testID} onLayout={onLayout} style={[upTo, style]}>
      <ContainerScope reached={reached}>
        {/* Kareler değişince yeni bir sorudur: sıra ve sonuç baştan başlar. */}
        <Content key={props.frames.map((frame) => frame.id).sort().join('|')} {...props} size={size} strip={strip} column={column} />
      </ContainerScope>
    </View>
  );
}

interface ContentProps extends CoreProcessFramesProps {
  size: ProcessFramesSize;
  strip: boolean;
  column: number | `${number}%`;
}

/** Görselin yanında en az bu kadar yazı kalır, yoksa cümle altına iner. Web'de `7ch`. */
const WORDS = 80;

/** Görsel ve altındaki ya da yanındaki yazı. */
function Body({ frame, step, beside }: { frame: ProcessFrame; step?: number; beside?: number | undefined }) {
  const t = useTokens();
  const token = t.processFrames;
  const grown = useTextScale(token.caption.fontSize);
  // En uzun kelime de sığmalıdır, ortadan bölünmez.
  const least = Math.max(WORDS, longestWord(frame.caption ?? '') * letterWidth * token.caption.fontSize) * grown;
  return (
    <>
      <View style={beside === undefined ? undefined : { width: beside, flexShrink: 0 }}>
        <Picture source={frame.source} word={frame.word} scene={frame.scene} alt={frame.alt} ratio="4:3" corner="inner" />
      </View>
      {(frame.caption ?? step) !== undefined && (
        <View style={[styles.text, { gap: t.space.xs }, beside === undefined ? { paddingHorizontal: token.padding, paddingBottom: step === undefined ? 0 : token.padding }  : [styles.words, { width: least }]]}>
          {step !== undefined && (
            <Text aria-hidden style={[token.number, { color: token.numberColor }]}>
              {step}
            </Text>
          )}
          {frame.caption !== undefined && (
            <Text accessibilityLanguage="en" style={[token.caption, styles.caption, { color: t.text.default }]}>
              {frame.caption}
            </Text>
          )}
        </View>
      )}
    </>
  );
}

const cardStyle = (t: Tokens) => ({ gap: t.processFrames.innerGap, padding: t.processFrames.padding, borderRadius: t.processFrames.radius, backgroundColor: t.processFrames.fill }) as const;

/** Okunan süreç: numara görünür. */
function Steps({ label, frames, column }: ContentProps) {
  const messages = useMessages(ProcessFramesTexts);
  const t = useTokens();
  return (
    <View role="list" aria-label={label} style={[styles.list, { gap: t.processFrames.gap }]}>
      {frames.map((frame, index) => (
        <View key={frame.id} role="listitem" aria-label={messages.step(index + 1)} style={[styles.card, cardStyle(t), { width: column }]}>
          <Body frame={frame} step={index + 1} />
        </View>
      ))}
    </View>
  );
}

const slide = fromTokens((t: Tokens) => ({ easing: Easing.bezier(...t.motion.slide.easing), duration: t.motion.slide.duration }));

/** Sıralama sorusu: butonla ya da basılı tutup sürükleyerek. */
function Order({ label, frames, answer, onOrder, checked, size, strip, column }: ContentProps) {
  const messages = useMessages(ProcessFramesTexts);
  const moment = useMoment();
  const t = useTokens();
  const token = t.processFrames;
  const game = useFrameOrder({ ids: frames.map((frame) => frame.id), answer, checked, onOrder });
  const { order, free } = game;
  /** Tutulan kart ve kalktığı yer. */
  const [held, setHeld] = useState<{ id: string; box: LayoutRectangle } | null>(null);
  /** Süren sürükleme. Parmak çizimden hızlıdır: sıra burada her zaman güncel durur. */
  const drag = useRef<{ id: string; box: LayoutRectangle; from: readonly string[]; order: readonly string[] } | null>(null);
  /** Butonla taşınan ya da parmaktan bırakılan kart, yerine varana kadar kalkık durur. */
  const [carried, carry] = useCarried(useReducedMotion());
  /** Bırakılan kart parmağın yerinden kendi yerine kayar. */
  const [landed, setLanded] = useState<{ id: string; frames: Keyframes } | null>(null);
  /** Yerlerin kutuları, sıra numarasıyla. */
  const [slots] = useState(() => new Map<number, LayoutRectangle>());
  const x = useSharedValue(0);
  const y = useSharedValue(0);
  const byId = (id: string) => frames.find((frame) => frame.id === id)!;
  const moved = (id: string, to: number) => announce(messages.moved(nameOf(byId(id)), to + 1, order.length));

  // Denetimin sonucu ekranda kartlarda görünür, okuyucuya burada tek cümleyle söylenir.
  const right = order.filter((id) => game.status(id) === 'correct').length;
  const judged = game.isDone || order.some((id) => game.status(id) === 'not-yet');
  useAnnounce(judged ? messages.result(right, order.length) : undefined, useRef(false));

  const step = (id: string, to: number | undefined) => {
    if (to === undefined) return;
    setLanded(null);
    carry(id);
    game.commit(game.place(id, to));
    moved(id, to);
  };

  const grab = (atX: number, atY: number) => {
    const at = free.find((index) => {
      const box = slots.get(index);
      return box && atX >= box.x && atX <= box.x + box.width && atY >= box.y && atY <= box.y + box.height;
    });
    if (at === undefined) return;
    setLanded(null);
    drag.current = { id: order[at]!, box: slots.get(at)!, from: order, order };
    setHeld(drag.current);
    moment('hold');
  };
  const over = (dx: number, dy: number) => {
    const now = drag.current;
    if (!now) return;
    const far = (index: number) => {
      const box = slots.get(index);
      return box ? Math.hypot(box.x - now.box.x - dx, box.y - now.box.y - dy) : Infinity;
    };
    const to = free.reduce((best, index) => (far(index) < far(best) ? index : best));
    if (to === now.order.indexOf(now.id)) return;
    now.order = game.place(now.id, to, now.order);
    moment('step');
  };
  const release = (dx: number, dy: number, kept: boolean) => {
    const now = drag.current;
    drag.current = null;
    if (!now) return;
    const at = (kept ? now.order : now.from).indexOf(now.id);
    const box = slots.get(at) ?? now.box;
    setLanded({
      id: now.id,
      frames: { from: { transform: [{ translateX: now.box.x + dx - box.x }, { translateY: now.box.y + dy - box.y }] }, to: { transform: [{ translateX: 0 }, { translateY: 0 }] } },
    });
    setHeld(null);
    carry(now.id);
    if (!kept) return game.apply(now.from);
    if (now.from.every((id, index) => id === now.order[index])) return;
    moment('select');
    game.commit(now.order);
    moved(now.id, at);
  };
  const pan = usePanGesture({
    testID: 'frames-drag',
    activateAfterLongPress: HOLD,
    onActivate: (event) => {
      'worklet';
      x.value = 0;
      y.value = 0;
      scheduleOnRN(grab, event.x, event.y);
    },
    onUpdate: (event) => {
      'worklet';
      x.value = event.translationX;
      y.value = event.translationY;
      scheduleOnRN(over, event.translationX, event.translationY);
    },
    onDeactivate: (event) => {
      'worklet';
      scheduleOnRN(release, event.translationX, event.translationY, !event.canceled);
    },
  });

  // Tutulan kart hep ilk çocuktur: sıra değişince görünümü yerinden sökülmez, parmak kopmaz.
  const rows = held ? [held.id, ...order.map((id) => (id === held.id ? null : id))] : order;
  const { easing, duration } = slide(t);
  const settle = duration > 0 ? LinearTransition.duration(duration).easing(easing) : undefined;
  return (
    <GestureHandlerRootView style={styles.root}>
      <GestureDetector gesture={pan}>
        <View testID="frames-list" role="list" aria-label={label} style={[styles.list, { gap: token.gap }]}>
          {rows.map((id) => {
            const isSlot = id === null;
            const index = isSlot ? order.indexOf(held!.id) : order.indexOf(id);
            const measure = ({ nativeEvent }: { nativeEvent: { layout: LayoutRectangle } }) => slots.set(index, nativeEvent.layout);
            // Tutulan kartın yeri kesik çizgiyle bekler: damganın boş yeri gibi.
            if (isSlot) return <View key="slot" onLayout={measure} aria-hidden style={[styles.slot, { width: column, minHeight: held!.box.height, borderRadius: token.radius, borderWidth: t.lineWidth.control, borderColor: token.slot }]} />;
            const frame = byId(id);
            const name = nameOf(frame);
            const status = game.status(id);
            const isHeld = held?.id === id;
            const isUp = isHeld || carried === id;
            return (
              <Animated.View
                key={id}
                role="listitem"
                aria-label={[messages.place(index + 1, order.length), status && messages[status]].filter(Boolean).join('. ')}
                onLayout={isHeld ? undefined : measure}
                layout={isHeld || landed?.id === id ? undefined : settle}
                style={[{ width: column }, isHeld && [styles.held, { left: held.box.x, top: held.box.y, width: held.box.width, height: held.box.height }], isUp && { zIndex: t.layer.raised }, landed?.id === id && animate([landed.frames, t.motion.slide])]}
              >
                <Follow on={isHeld} x={x} y={y}>
                  {/* Sonuçlanan kart ışıklıdır: içindeki yazı ve buton açık temanın rengini alır. */}
                  <Lit on={status === 'correct' || status === 'not-yet'}>
                    {(t) => (
                      <Animated.View
                        style={[
                          styles.card,
                          cardStyle(t),
                          !strip && styles.beside,
                          { transform: [{ scale: isUp ? 1 / t.scale.page : 1 }] },
                          // Sıra tamamlanınca kareler soldan sağa birer kez basar: süreç oynamış gibi.
                          game.isDone ? animate([pat(t), t.motion.place, { delay: t.delay.segment * index }]) : transition(isUp ? t.motion.lift : t.motion.land, 'transform'),
                        ]}
                      >
                        <StateLayer {...faceState(t, isUp ? 'selected' : status)} radius={token.radius} />
                        <View style={[styles.grip, { gap: token.innerGap }, !strip && [styles.beside, styles.wrap]]}>
                          <Body frame={frame} beside={strip ? undefined : token.picture[size]} />
                        </View>
                        {/* Butonların yeri hep ayrılır: kart yerini bulunca yazı kaymaz. Üstlerindeki boşluk köşeye basılan işaretindir. */}
                        <View style={[strip ? styles.across : styles.down, { gap: t.space.xs, minWidth: t.size.control.md, minHeight: strip ? t.size.control.md : 2 * t.size.control.md + t.space.xs, marginTop: strip ? 0 : token.badgeRoom }]}>
                          {status !== 'correct' &&
                            ([-1, 1] as const).map((by) => (
                              <IconButton
                                key={by}
                                icon={by < 0 ? (strip ? ArrowLeftIcon : ArrowUpIcon) : strip ? ArrowRightIcon : ArrowDownIcon}
                                label={by < 0 ? messages.earlier(name) : messages.later(name)}
                                variant="secondary"
                                size="md"
                                disabled={game.next(id, by) === undefined}
                                onPress={() => step(id, game.next(id, by))}
                              />
                            ))}
                        </View>
                        <FaceBadge status={status} label={status ? messages[status] : undefined} />
                      </Animated.View>
                    )}
                  </Lit>
                </Follow>
              </Animated.View>
            );
          })}
        </View>
      </GestureDetector>
    </GestureHandlerRootView>
  );
}

/** Tutulan kart parmağı arayüz iş parçacığında izler. */
function Follow({ on, x, y, children }: { on: boolean; x: SharedValue<number>; y: SharedValue<number>; children: ReactNode }) {
  const place = useAnimatedStyle(() => ({ transform: on ? [{ translateX: x.value }, { translateY: y.value }] : [{ translateX: 0 }, { translateY: 0 }] }), [on]);
  return <Animated.View style={[styles.grow, place]}>{children}</Animated.View>;
}

const styles = StyleSheet.create({
  root: { width: '100%' },
  list: { flexDirection: 'row', flexWrap: 'wrap' },
  card: { flexGrow: 1, borderCurve: 'continuous' },
  beside: { flexDirection: 'row', alignItems: 'center' },
  wrap: { flexWrap: 'wrap' },
  // Daralabilseydi Yoga tabanını 0 sayar, cümle görselin altına inmek yerine ezilirdi.
  words: { flexGrow: 1, flexShrink: 0, maxWidth: '100%' },
  grip: { flexGrow: 1, flexShrink: 1, minWidth: 0 },
  grow: { flexGrow: 1, flexShrink: 1, minWidth: 0 },
  text: { flexDirection: 'row', alignItems: 'baseline' },
  caption: { flexShrink: 1 },
  across: { flexDirection: 'row', justifyContent: 'space-between' },
  down: { justifyContent: 'center' },
  held: { position: 'absolute' },
  slot: { borderStyle: 'dashed', borderCurve: 'continuous' },
});
