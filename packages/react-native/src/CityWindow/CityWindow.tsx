import { useEffect, useEffectEvent, useId, useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import Svg, { ClipPath, Defs, Ellipse, Image as SvgImage, Path } from 'react-native-svg';
import { pawShape, pawWindow, type CityName } from '@tofygo/art';
import { cityViewSources } from '@tofygo/art/native';
import { enterScale, timing, useCityName, windowHeight, windowToes, windowWidth, type CityWindowProps as CoreCityWindowProps, type WindowToe } from '@tofygo/core';
import { useReducedMotion, useTokens } from '../TofyProvider/context.ts';
import { TofyStage } from '../TofyStage/TofyStage.tsx';
import { useDisplayType } from '../internal/font-line.ts';
import { useInterrupt } from '../internal/interrupt.tsx';
import { animate, type Keyframes } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { PawPrint } from '../internal/paw.tsx';
import { PressBox } from '../internal/press.tsx';

export interface CityWindowProps extends CoreCityWindowProps, NativeProps {}

/** Kaba oranla yazılmış yer değiştirme ve ölçek. */
const place = (x: number, y: number, scale: number): Keyframes[string] => ({ transform: [{ translateX: `${x * 100}%` }, { translateY: `${y * 100}%` }, { scale }] });
const still = place(0, 0, 1);

/** Her şehrin girişi bir kez hesaplanır; kareler her çizimde aynı kalsın. */
const entrances = new Map<CityName, { zoom: Keyframes; arrive: Keyframes; inside: Keyframes[string]; own: WindowToe; scale: number }>();
function entranceOf(city: CityName) {
  const known = entrances.get(city);
  if (known) return known;
  const own = windowToes(city).find(({ isOwn }) => isOwn)!;
  const scale = enterScale(own);
  const [x, y] = [0.5 - own.toe.cx / windowWidth, 0.5 - own.toe.cy / windowHeight];
  const inside = place(x, y, scale);
  const made = { own, scale, inside, zoom: { from: still, to: inside }, arrive: { from: place(-x, -y, 1 / scale), to: still } };
  entrances.set(city, made);
  return made;
}
/** Yastığın yazıya kalan eni ve boyu, pati boyunun oranı. */
const padRoom = { width: 0.6, height: 0.32 };
/** Büyüyen parmağın üstüne son boyunda çizilmiş şehir gelir: büyütülen resim bulanık kalmaz. */
const reveal: Keyframes = { '0%': { opacity: 0 }, '65%': { opacity: 0 }, '85%': { opacity: 1 }, '100%': { opacity: 1 } };

export function CityWindow({ city, label, onEnter, size = 'lg', testID, style, ref }: CityWindowProps) {
  const t = useTokens();
  const token = t.cityWindow;
  const reduced = useReducedMotion();
  const name = useCityName()(city);
  // Pencere yeterince geniş mi? Dar yerde şehirler seçilmez, düz pati kalır. Ölçülene kadar hiçbiri çizilmez.
  const [width, setWidth] = useState(0);
  const isWide = width >= pawWindow.minWidth;
  const nameType = useDisplayType(t.type.title[width >= t.breakpoint.md ? 'wide' : 'narrow']);
  const belowType = useDisplayType(t.type.title.narrow);
  // Kelime bölünmez: yazı büyüyünce yastığa sığmayan ad patinin altına iner. En uzun kelimenin eni ve adın boyu ayrı ölçülür.
  const [word, setWord] = useState(0);
  const [tall, setTall] = useState(0);
  const isInside = word <= width * padRoom.width && tall <= ((width * windowHeight) / windowWidth) * padRoom.height;
  const [phase, setPhase] = useState<'idle' | 'entering' | 'inside'>('idle');
  const [seen, setSeen] = useState<CityName | null>(null);
  const entering = phase === 'entering';
  const motion = t.motion.enter;

  const enter = () => {
    setSeen(city);
    setPhase('inside');
    onEnter();
  };
  useInterrupt(entering && isWide, enter);
  // Giriş bitince ekran açılır. Uygulama başka ekrana geçmediyse pencere eski hâline döner.
  const arrives = useEffectEvent(enter);
  useEffect(() => {
    if (phase === 'idle' || (entering && !isWide)) return;
    const timer = setTimeout(() => (entering ? arrives() : setPhase('idle')), entering ? motion.duration : timing.cityWait);
    return () => clearTimeout(timer);
  }, [phase, entering, isWide, motion]);

  const { own, scale, zoom, arrive, inside } = entranceOf(city);
  const origin = `${(own.toe.cx / windowWidth) * 100}% ${(own.toe.cy / windowHeight) * 100}%`;
  return (
    <PressBox
      ref={ref}
      testID={testID}
      aria-label={label}
      sound="button"
      pressedFill="transparent"
      radius={token.radius}
      // Yürüyen hareketi bitiren dokunuş ikinci kez içeri sokmaz. Aynı şehirde hareket bir daha oynamaz.
      onPress={() => {
        if (phase !== 'idle') return;
        if (reduced || seen === city) enter();
        else setPhase('entering');
      }}
      style={[styles.window, { width: token.width[size] }, style]}
    >
      <View aria-hidden style={[styles.scene, { borderRadius: token.radius }]} onLayout={({ nativeEvent }) => setWidth(Math.round(nativeEvent.layout.width))}>
        <Animated.View style={[StyleSheet.absoluteFill, { transformOrigin: origin }, isWide && phase === 'inside' && inside, isWide && entering && animate([zoom, motion])]}>
          {width > 0 && (isWide ? <PawWindow city={city} width={width} /> : <PawPrint size={width} color={token.paw} toes={[token.day.morning, token.day.noon, token.day.afternoon, token.day.evening]} />)}
          {width > 0 && (
            <View style={[styles.pad, !isInside && { opacity: t.opacity.hidden }]}>
              <View style={styles.ruler}>
                <Text onLayout={({ nativeEvent }) => setWord(nativeEvent.layout.width)} style={nameType}>
                  {name.replaceAll(' ', '\n')}
                </Text>
              </View>
              <Text onLayout={({ nativeEvent }) => setTall(nativeEvent.layout.height)} style={[nameType, styles.name, { color: token.text }]}>
                {name}
              </Text>
            </View>
          )}
        </Animated.View>
        {isWide && phase !== 'idle' && (
          <Animated.View style={[StyleSheet.absoluteFill, entering && animate([arrive, motion], [reveal, motion])]}>
            <Image source={cityViewSources[city] as never} resizeMode="stretch" accessible={false} style={viewAt(own, scale)} />
          </Animated.View>
        )}
        {entering && !isWide && (
          <View style={styles.tofy}>
            <TofyStage motion="pass-by" size="lg" alt="" onEnd={enter} />
          </View>
        )}
      </View>
      {!isInside && (
        <Text aria-hidden style={[belowType, styles.name, { marginTop: token.textGap, color: t.text.default }]}>
          {name}
        </Text>
      )}
    </PressBox>
  );
}

const percent = (part: number, whole: number) => `${(part / whole) * 100}%` as const;
/** Şehrin çizimi içeri girilmiş hâlde: parmağın ortası pencerenin ortasındadır. */
const viewAt = ({ toe, view }: WindowToe, scale: number) =>
  ({
    position: 'absolute',
    left: percent(windowWidth / 2 + (view.x - toe.cx) * scale, windowWidth),
    top: percent(windowHeight / 2 + (view.y - toe.cy) * scale, windowHeight),
    width: percent(view.width * scale, windowWidth),
    height: percent(view.height * scale, windowHeight),
  }) as const;

function PawWindow({ city, width }: { city: CityName; width: number }) {
  const token = useTokens().cityWindow;
  // Çizim içindeki kimlik sayfada tek olmalı; `:` adreste geçersizdir.
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  const toes = windowToes(city);
  return (
    <Svg width={width} height={(width * windowHeight) / windowWidth} viewBox={pawShape.viewBox}>
      <Defs>
        {toes.map(({ toe, rx, ry }, index) => (
          <ClipPath key={index} id={`${id}-${index}`}>
            <Ellipse cx={toe.cx} cy={toe.cy} rx={rx} ry={ry} transform={`rotate(${toe.rotate} ${toe.cx} ${toe.cy})`} />
          </ClipPath>
        ))}
      </Defs>
      <Path d={pawShape.pad} fill={token.paw} />
      {toes.map(({ toe, rx, ry, frame }, index) => (
        <Ellipse key={index} cx={toe.cx} cy={toe.cy} rx={rx + frame} ry={ry + frame} fill={token.frame} transform={`rotate(${toe.rotate} ${toe.cx} ${toe.cy})`} />
      ))}
      {toes.map(({ city: shown, view }, index) => (
        <SvgImage key={index} href={cityViewSources[shown] as never} {...view} preserveAspectRatio="none" clipPath={`url(#${id}-${index})`} />
      ))}
    </Svg>
  );
}

const styles = StyleSheet.create({
  window: { maxWidth: '100%' },
  // Oran içteki kutudadır. Dıştakinde dursaydı Yoga yüksekliği daralmadan önceki genişlikten hesaplardı.
  scene: { width: '100%', aspectRatio: windowWidth / windowHeight, overflow: 'hidden' },
  // Yastığın ortası, pati çiziminin yüzde 71'indedir.
  pad: { position: 'absolute', left: '20%', right: '20%', top: '46%', height: '50%', justifyContent: 'center' },
  name: { textAlign: 'center' },
  // Yalnızca ölçülür, görünmez. Kabı yastıktan çok geniştir, kelime satır başında bölünmez.
  ruler: { position: 'absolute', width: '1000%', alignItems: 'flex-start', opacity: 0 },
  tofy: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center' },
});
