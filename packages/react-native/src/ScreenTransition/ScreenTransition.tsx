import { use, useCallback, useEffect, useEffectEvent, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { StyleSheet, useWindowDimensions, View, type HostInstance } from 'react-native';
import Animated from 'react-native-reanimated';
import { emblemShape, hasCharacter } from '@ds/brand';
import { CharacterHoldContext, heldPassport, nightPrint, passportParts, useScreens, useMoment, type ScreenTransitionProps as CoreScreenTransitionProps } from '@ds/core';
import type { Motion, Tokens } from '@ds/tokens/native';
import { CharacterStage } from '../CharacterStage/CharacterStage.tsx';
import { resolveTokens, useReducedMotion, useApp, useTokens } from '../AppProvider/context.ts';
import { useDevice } from '../AppProvider/device.ts';
import { useFocusWhenSeen } from '../internal/announce.ts';
import { RowContext, useContainer, useRowItem } from '../internal/container.tsx';
import { useInterrupt } from '../internal/interrupt.tsx';
import { Leaving } from '../internal/leaving.tsx';
import { animate, curve, fade, fadeOut, type Keyframes } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { EmblemPrint } from '../internal/emblem.tsx';
import { latestPress } from '../internal/opener.ts';
import { boxOf, findOrigin, hasOrigin, OriginArea, type Origins } from '../internal/origin.tsx';
import { useMergedRef } from '../internal/refs.ts';
import { RevealContext, SteadyContext } from '../internal/screen.ts';
import { fromTokens } from '../internal/styles.ts';

export interface ScreenTransitionProps extends CoreScreenTransitionProps, NativeProps {}

const slide = (from: number, to: number): Keyframes => ({ from: { transform: [{ translateX: `${from * 100}%` }] }, to: { transform: [{ translateX: `${to * 100}%` }] } });
/** Ekran pasaport sayfası gibi yana kayar. */
const pages = { forward: { enter: slide(1, 0), leave: slide(0, -1) }, back: { enter: slide(-1, 0), leave: slide(0, 1) } };
/** Yola basılan izler. */
const steps = [0, 1, 2];
const step: Keyframes = { '0%': { opacity: 0 }, '40%': { opacity: 1 }, '100%': { opacity: 0 } };

type Book = NonNullable<ReturnType<typeof heldPassport>>;
type Print = NonNullable<ReturnType<typeof nightPrint>>;

const last = (...list: Motion[]) => Math.max(...list.map(({ delay, duration }) => delay + duration));
/** Kalkış ve büyüme tek yoldur, her bölümün eğrisi kendisinindir: iki ayrı hareket aynı `transform`u ezerdi. */
const growing = fromTokens<Motion>(({ motion: { coverGrow } }) => ({ ...coverGrow, delay: 0, duration: last(coverGrow) }));
const grow = (t: Tokens, { from }: Book): Keyframes => {
  const [turn, lean] = [from.turn, from.lean].map((degrees) => (degrees * Math.PI) / 180) as [number, number];
  // Kalkarken alt kenarı yerinde durur: çizimdeki pasaport hep altında kalır, ekranda iki pasaport görünmez.
  // Ortası bu yüzden kendi eğiminde yukarı kayar. Reanimated aynı adlı iki kaydırmayı bir sayar, yol tek kaydırmada yazılır.
  const held = (by: number) => {
    const down = (from.height * (1 - by)) / 2;
    const across = down * Math.tan(lean);
    return [{ translateX: from.x + across * Math.cos(turn) - down * Math.sin(turn) }, { translateY: from.y + across * Math.sin(turn) + down * Math.cos(turn) }, { rotate: `${from.turn}deg` }, { skewX: `${from.lean}deg` }, { scale: from.scale * by }];
  };
  return {
    '0%': { transform: held(1), animationTimingFunction: curve(t.motion.coverLift.easing) },
    [`${(100 * last(t.motion.coverLift)) / growing(t).duration}%`]: { transform: held(t.scale.lifted), animationTimingFunction: curve(t.motion.coverGrow.easing) },
    '100%': { transform: [{ translateX: 0 }, { translateY: 0 }, { rotate: '0deg' }, { skewX: '0deg' }, { scale: 1 }] },
  };
};
/** Kapak sol kenarından açılır. */
const open = ({ width }: Book): Keyframes => {
  const turned = (rotateY: string) => ({ transform: [{ perspective: width * 2.5 }, { rotateY }] });
  return { from: turned('0deg'), to: turned('-90deg') };
};
/** Kapak döndükçe koyulaşır, amblem ve sırt çizgisi krem kalır. */
const shade = fromTokens<Keyframes>((t) => ({ from: { opacity: 0 }, to: { opacity: t.opacity.rest } }));
/** Gece her yeri örtünce giden ekran kalkar: iki ekranın karakteri aynı anda görünmez. */
const gone: Keyframes = { '0%': { opacity: 1 }, '1%': { opacity: 0 }, '100%': { opacity: 0 } };
const spread = ({ from, to }: Print): Keyframes => ({ from: { transform: [{ scale: from }] }, to: { transform: [{ scale: to }] } });
const boxAt = ({ x, y, width, height }: Book | Print) => ({ position: 'absolute', left: x, top: y, width, height }) as const;

export function ScreenTransition({ screenKey, children, direction, kind, onEnd, testID, style, ref }: ScreenTransitionProps) {
  const t = useTokens();
  const token = t.screenTransition;
  const moment = useMoment();
  const { audience } = useApp();
  const reduced = useReducedMotion();
  const rowItem = useRowItem();
  const { reached, onLayout } = useContainer();
  const { now, leaving, run, playing, ...way } = useScreens({ screenKey, children, direction, kind });
  const box = useRef<HostInstance>(null);
  const screen = useRef<HostInstance>(null);
  const reveal = use(RevealContext);
  /** Dar kapta karakter geçer. Geniş kapta şehre CityWindow girer; burada yalnızca sayfa kayar. */
  const isWalk = hasCharacter && playing && way.kind === 'city' && !reached.includes('md') && !reduced;
  const isGrowing = way.kind === 'cover' || way.kind === 'night';
  /** Büyüyen parça nereden çıkar? Ekran değişince bir kez ölçülür. İkisi de yoksa yeni ekran yalnızca belirir. */
  const [grown, setGrown] = useState<{ run: number; tall: number; book?: Book | null; print?: Print | null }>({ run: 0, tall: 0 });
  const look = !playing ? undefined : isWalk ? 'walk' : !isGrowing ? 'page' : reduced ? 'fade' : grown.run !== run ? 'wait' : grown.book ? 'cover' : grown.print ? 'night' : 'fade';
  const isPage = look === 'page';
  const left = useRef<Origins>(null);
  /** Menü giden ekranda da var: gelen ekranınki yerinde durur. Yoksa sayfasıyla birlikte kayar, giden sayfanın butonunu örtmez. */
  const [barred, setBarred] = useState(0);
  /** Yeni ekranında karakter olan son geçiş. Giden ekrandaki eşi hemen çekilir: sayfa kayarken ekranda iki karakter görünmez. */
  const [met, setMet] = useState(0);
  const onCharacter = useCallback(() => setMet(run), [run]);
  /** Karakter geçti, zemini açılıyor. Yeni ekran altında hazırdır, dokunuşu o alır. */
  const [isLifted, setLifted] = useState(false);
  const isLifting = isLifted && !playing;
  /** Giden ekran görüldüğü yerde ve boyda kalır: kaydırılmışsa başına sıçramaz, gelen ekran uzunsa altındaki buton aşağı kaymaz. */
  const [scrolled, setScrolled] = useState({ run: 0, by: 0 });
  const [tall, setTall] = useState(0);
  const [held, setHeld] = useState({ run, tall });
  if (held.run !== run) setHeld({ run, tall });
  const { height } = useWindowDimensions();
  const measure = useEffectEvent(() => {
    if (hasOrigin(left.current, 'bar')) setBarred(run);
    if (!isGrowing || reduced) return;
    const room = boxOf(box.current);
    if (!room) return setGrown({ run, tall: 0 });
    // Kaydırılmış geçişin başı ekranın üstünde kalır, birazdan yerine döner.
    const top = Math.max(room.y, 0);
    const page = { width: room.width, height: Math.min(room.height, height) };
    const seen = (part: HostInstance | null | undefined) => {
      const at = boxOf(part);
      return at && { ...at, x: at.x - room.x, y: at.y - top };
    };
    if (way.kind === 'cover') return setGrown({ run, tall: page.height, book: heldPassport(seen(findOrigin(left.current, 'passport')), page) });
    const own = seen(findOrigin(left.current, 'print'));
    const part = own ?? seen(findOrigin(left.current, 'stamp')) ?? seen(latestPress()[0]) ?? { ...page, x: 0, y: 0 };
    setGrown({ run, tall: page.height, print: nightPrint(part, page, own !== null) });
  });
  useLayoutEffect(() => {
    if (run > 0) measure();
  }, [run]);

  const finish = () => {
    setLifted(isWalk);
    way.end();
    onEnd?.();
  };
  const end = useEffectEvent(finish);
  useInterrupt(playing, finish);
  const { screen: slid, fade: faded, reduced: seenAtOnce, coverGrow, coverOpen, nightGrow, nightReveal } = t.motion;
  const lengths = { page: last(slid, faded), cover: last(coverGrow, coverOpen), night: last(nightGrow, nightReveal), fade: last(seenAtOnce) };
  const length = look === undefined || look === 'walk' || look === 'wait' ? undefined : lengths[look];
  /** Yeni ekranın yerine oturduğu son geçiş: kapak dönmeyi bitirirken ekrana basılır. */
  const [landed, setLanded] = useState(0);
  useEffect(() => {
    if (length === undefined) return;
    const timers = [setTimeout(() => setLanded(run), last(coverGrow)), setTimeout(() => end(), length)];
    return () => timers.forEach((timer) => clearTimeout(timer));
  }, [run, length, coverGrow]);
  useEffect(() => {
    if (!isLifting) return;
    const timer = setTimeout(() => setLifted(false), t.motion.fade.duration);
    return () => clearTimeout(timer);
  }, [isLifting, t]);
  const arrive = useEffectEvent(() => {
    if (!isWalk) moment('screen-change');
    // Kaydırılmış ekranda yeni soru öncekinin kaldığı yerden değil, başından başlar.
    reveal?.(box.current, 'start', 0, (by) => setScrolled({ run, by }));
  });
  useEffect(() => {
    if (run > 0) arrive();
  }, [run]);
  // Yeni ekran geçiş bitince görünür: karakter yürürken altında saydam bekler.
  useFocusWhenSeen(screen, run > 0 && !playing, t.motion.fade.duration);

  // Çizimdeki pasaport her modda aynı renktir: büyüyen eşi de açık temanın renklerini okur.
  const drawn = resolveTokens({ theme: 'light', contrast: 'normal', audience }, useDevice(), reduced).screenTransition.cover;
  const frames = useMemo(() => ({ book: grown.book && { grow: grow(t, grown.book), open: open(grown.book) }, print: grown.print && spread(grown.print) }), [t, grown]);
  const book = look === 'cover' && grown.book && frames.book ? { ...grown.book, frames: frames.book } : null;
  const print = look === 'night' && grown.print && frames.print ? { ...grown.print, frames: frames.print } : null;
  /** Kapağın altında duran, kapak daha belirirken görünmez: kapağın rengini açardı. */
  const underCover: Parameters<typeof animate>[number] = [fade, t.motion.state, { delay: last(t.motion.coverLift) }];
  /** Yeni ekran pasaportun sayfasında durur ve onunla birlikte büyür. */
  const onBook = book && {
    maxHeight: grown.tall,
    overflow: 'hidden' as const,
    transformOrigin: [book.x + book.width / 2, book.y + book.height / 2, 0],
    ...animate([book.frames.grow, growing(t)], underCover),
  };

  const page = pages[way.direction];
  const against = pages[way.direction === 'forward' ? 'back' : 'forward'];
  return (
    <View ref={useMergedRef(box, ref)} testID={testID} onLayout={(event) => {
        onLayout(event);
        setTall(event.nativeEvent.layout.height);
      }} style={[styles.box, playing && styles.clip, rowItem, style]}>
      {/* İçindeki ekran kırılımını kendi kabından alır; geçiş araya yeni bir kap koymaz. */}
      <RowContext value={false}>
        {/* Giden sayfa solmaz: altından uygulamanın zemini parlardı. */}
        {leaving && (
          <Animated.View key={leaving.key} aria-hidden style={[styles.leaving, held.tall > 0 && { height: held.tall }, scrolled.run === run && { top: scrolled.by }, isPage && animate([page.leave, t.motion.screen]), print && animate([gone, t.motion.nightReveal])]}>
            {/* Gelen ekranla aynı kutudadır: giden ekran geçişte yeniden kurulmaz, yazısı ve sesi yarıda kesilmez. */}
            <View style={[styles.screen, styles.plain]}>
              <CharacterHoldContext value>
                <Leaving>
                  <OriginArea ref={left} taken={look === 'night' ? 'print' : isWalk || look === 'fade' || (isPage && met === run) ? 'character' : undefined}>
                    <SteadyContext value={isPage ? animate([against.leave, t.motion.screen]) : undefined}>{leaving.children}</SteadyContext>
                  </OriginArea>
                </Leaving>
              </CharacterHoldContext>
            </View>
          </Animated.View>
        )}
        {book && (
          // Pasaport karakterin elinden kalkar ve büyür. Karakterin parmakları tek karede kaybolmaz.
          <View aria-hidden style={styles.growth}>
            <Animated.View style={[boxAt(book), animate([book.frames.grow, growing(t)], [fade, t.motion.state])]}>
              <View style={[StyleSheet.absoluteFill, { borderRadius: book.corner, backgroundColor: drawn.fill }]} />
              <View style={[styles.part, passportParts.pages, { borderBottomLeftRadius: book.corner, backgroundColor: drawn.paper }]} />
              {/* Yeni ekranın zeminidir, bu yüzden uygulamanın temasını okur. */}
              <Animated.View style={[styles.part, passportParts.leaf, { backgroundColor: token.cover.paper }, animate(underCover)]} />
            </Animated.View>
          </View>
        )}
        {print && (
          // Gece ekrandaki izin üstünde belirir ve büyür. Yeni ekran, gece her yeri kaplayınca gelir.
          <View aria-hidden style={styles.growth}>
            <Animated.View style={[boxAt(print), { transformOrigin: [print.core.x, print.core.y, 0] }, animate([print.frames, t.motion.nightGrow], [fade, t.motion.state])]}>
              <EmblemPrint size={print.width} color={token.night} />
            </Animated.View>
          </View>
        )}
        <Animated.View
          key={now.key}
          style={[
            styles.screen,
            { opacity: isWalk || look === 'wait' ? 0 : 1 },
            isPage && animate([page.enter, t.motion.screen], [fade, t.motion.fade]),
            look === 'fade' && animate([fade, t.motion.reduced]),
            // Daha yerine oturmadı: kesen dokunuş altından çıkan butona basmaz.
            (book || print) && landed !== run && styles.through,
            onBook,
            print && animate([fade, t.motion.nightReveal]),
          ]}
        >
          <View ref={screen} tabIndex={run > 0 ? -1 : undefined} style={[styles.screen, styles.plain]}>
            <CharacterHoldContext value={isWalk}>
              <Leaving when={false}>
                <OriginArea onCharacter={onCharacter}>
                  <SteadyContext value={isPage && barred === run ? animate([against.enter, t.motion.screen]) : undefined}>{now.children}</SteadyContext>
                </OriginArea>
              </Leaving>
            </CharacterHoldContext>
          </View>
        </Animated.View>
        {book && (
          <View aria-hidden style={styles.growth}>
            <Animated.View style={[boxAt(book), animate([book.frames.grow, growing(t)], [fade, t.motion.state])]}>
              <Animated.View style={[styles.part, styles.front, passportParts.front, { borderTopLeftRadius: book.corner, borderTopRightRadius: book.corner, backgroundColor: drawn.fill }, animate([book.frames.open, coverOpen])]}>
                <Animated.View style={[StyleSheet.absoluteFill, { borderTopLeftRadius: book.corner, borderTopRightRadius: book.corner, backgroundColor: drawn.shade }, animate([shade(t), coverOpen])]} />
                <View style={[styles.part, passportParts.spine, { borderRadius: t.radius.full, backgroundColor: drawn.paper }]} />
                {emblemShape.own && (
                  <View style={[styles.part, passportParts.crest]}>
                    <EmblemPrint size={(book.width * parseFloat(passportParts.crest.width)) / 100} color={drawn.paper} />
                  </View>
                )}
              </Animated.View>
            </Animated.View>
          </View>
        )}
        {isPage && audience === 'child' && (
          // Yolun izleri: gidilen yöne üç adım, geçişle birlikte silinir.
          <View aria-hidden style={[styles.steps, { bottom: token.steps.bottom, gap: token.steps.gap, transform: [{ scaleX: way.direction === 'back' ? -1 : 1 }] }]}>
            {steps.map((turn) => (
              <Animated.View key={turn} style={[{ opacity: 0 }, animate([step, t.motion.fade, { delay: t.delay.bar * turn }])]}>
                <View style={{ transform: [{ translateY: turn % 2 ? token.steps.size * -0.6 : 0 }, { rotate: '90deg' }] }}>
                  <EmblemPrint size={token.steps.size} color={token.steps.fill} />
                </View>
              </Animated.View>
            ))}
          </View>
        )}
        {(isWalk || isLifting) && (
          // Yeni şehre geçiş: karakter tek renk zeminde yürür, bitince yeni ekran altında hazırdır.
          <Animated.View aria-hidden style={[styles.walk, { zIndex: t.layer.raised, backgroundColor: token.walk }, isLifting && styles.through, animate([isLifting ? fadeOut : fade, t.motion.fade])]}>
            {/* Yeni sayfa ekrandan uzunsa karakter sayfanın değil ekranın ortasında yürür. */}
            {isWalk && (
              <View style={[styles.scene, { maxHeight: height }]}>
                <CharacterStage key={run} motion="pass-by" size="lg" alt="" onEnd={finish} style={styles.across} />
              </View>
            )}
          </Animated.View>
        )}
      </RowContext>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { flexGrow: 1, width: '100%' },
  clip: { overflow: 'hidden' },
  screen: { flexGrow: 1 },
  /** Web önizlemesinde odak çizgisi görünmesin: ekran basılacak bir yer değildir. */
  plain: { outlineWidth: 0 },
  /** Karakter kabın bir ucundan girer, öbür ucundan çıkar. */
  across: { width: '100%', maxWidth: '100%', height: 'auto', aspectRatio: 1 },
  leaving: { ...StyleSheet.absoluteFill, overflow: 'hidden', pointerEvents: 'none' },
  steps: { position: 'absolute', left: 0, right: 0, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', pointerEvents: 'none' },
  walk: { ...StyleSheet.absoluteFill, overflow: 'hidden' },
  scene: { height: '100%', alignItems: 'center', justifyContent: 'center' },
  through: { pointerEvents: 'none' },
  /** Yer pencereden ölçülür: sağdan sola yazılan dilde `left` karşı kenara geçmez. */
  growth: { ...StyleSheet.absoluteFill, direction: 'ltr', pointerEvents: 'none' },
  part: { position: 'absolute' },
  front: { transformOrigin: '0% 50%' },
});
