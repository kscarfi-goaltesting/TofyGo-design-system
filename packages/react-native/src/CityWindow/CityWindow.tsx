import { useEffect, useEffectEvent, useRef, useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import type { CityName } from '@ds/art';
import { emblemWindow, hasCharacter } from '@ds/brand';
import { cityViewSources } from '@ds/art/native';
import { enterScale, timing, useCityName, windowHeight, windowLabel, windowSegments, windowWidth, type CityWindowProps as CoreCityWindowProps, type WindowSegment } from '@ds/core';
import { useReducedMotion, useTokens } from '../AppProvider/context.ts';
import { CharacterStage } from '../CharacterStage/CharacterStage.tsx';
import { useDisplayType } from '../internal/font-line.ts';
import { useRowItem } from '../internal/container.tsx';
import { useInterrupt } from '../internal/interrupt.tsx';
import { Lit, useLitTokens } from '../internal/lit.tsx';
import { animate, fadeOut, type Keyframes } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { EmblemPrint } from '../internal/emblem.tsx';
import { EmblemWindow } from '../internal/emblem-window.tsx';
import { PressBox } from '../internal/press.tsx';

export interface CityWindowProps extends CoreCityWindowProps, NativeProps {}

/** Kaba oranla yazılmış yer değiştirme ve ölçek. */
const place = (x: number, y: number, scale: number): Keyframes[string] => ({ transform: [{ translateX: `${x * 100}%` }, { translateY: `${y * 100}%` }, { scale }] });
const still = place(0, 0, 1);

/** Her şehrin girişi bir kez hesaplanır; kareler her çizimde aynı kalsın. */
const entrances = new Map<CityName, { zoom: Keyframes; arrive: Keyframes; inside: Keyframes[string]; own: WindowSegment; scale: number }>();
function entranceOf(city: CityName) {
  const known = entrances.get(city);
  if (known) return known;
  const own = windowSegments(city).find(({ isOwn }) => isOwn)!;
  const scale = enterScale(own);
  const [x, y] = [0.5 - own.segment.cx / windowWidth, 0.5 - own.segment.cy / windowHeight];
  const inside = place(x, y, scale);
  const made = { own, scale, inside, zoom: { from: still, to: inside }, arrive: { from: place(-x, -y, 1 / scale), to: still } };
  entrances.set(city, made);
  return made;
}
/** Büyüyen parçanın üstüne son boyunda çizilmiş şehir gelir: büyütülen resim bulanık kalmaz. */
const reveal: Keyframes = { '0%': { opacity: 0 }, '65%': { opacity: 0 }, '85%': { opacity: 1 }, '100%': { opacity: 1 } };

export function CityWindow({ city, label, onEnter, size = 'lg', testID, style, ref }: CityWindowProps) {
  const t = useTokens();
  const reduced = useReducedMotion();
  // Yazının yanında daralır, yazıyı sıfıra indirmez.
  const rowItem = useRowItem();
  const name = useCityName()(city);
  // Pencere yeterince geniş mi? Dar yerde şehirler seçilmez, düz amblem kalır. Ölçülene kadar hiçbiri çizilmez.
  const [width, setWidth] = useState(0);
  const isWide = width >= emblemWindow.minWidth;
  // Resimli pencere her temada gündüz gibi parlaktır. Dar yerdeki düz amblem temanın renklerini alır: koyu zeminde kaybolmaz.
  const token = useLitTokens(isWide).cityWindow;
  const nameType = useDisplayType(t.type.title[width >= t.breakpoint.md ? 'wide' : 'narrow']);
  const belowType = useDisplayType(t.type.title.narrow);
  // Kelime bölünmez: yazı büyüyünce amblemin gövdesine sığmayan ad alta iner. En uzun kelimenin eni ve adın boyu ayrı ölçülür.
  const [word, setWord] = useState(0);
  const [tall, setTall] = useState(0);
  const isInside = windowLabel !== null && word <= width * windowLabel.width && tall <= ((width * windowHeight) / windowWidth) * windowLabel.height;
  const [phase, setPhase] = useState<'idle' | 'entering' | 'inside'>('idle');
  const [seen, setSeen] = useState<CityName | null>(null);
  const entering = phase === 'entering';
  const motion = t.motion.enter;

  // Hareketin bitişi ile dokunuş aynı ana düşebilir: içeri bir kez girilir.
  const entered = useRef(false);
  const enter = () => {
    if (entered.current) return;
    entered.current = true;
    setSeen(city);
    setPhase('inside');
    onEnter();
  };
  useInterrupt(entering && isWide, enter);
  // Giriş bitince ekran açılır. Uygulama başka ekrana geçmediyse pencere eski hâline döner.
  const arrives = useEffectEvent(enter);
  useEffect(() => {
    if (phase === 'idle' || (entering && !isWide)) return;
    const timer = setTimeout(
      () => {
        if (entering) return arrives();
        entered.current = false;
        setPhase('idle');
      },
      entering ? motion.duration : timing.cityWait,
    );
    return () => clearTimeout(timer);
  }, [phase, entering, isWide, motion]);

  const { own, scale, zoom, arrive, inside } = entranceOf(city);
  const origin = `${(own.segment.cx / windowWidth) * 100}% ${(own.segment.cy / windowHeight) * 100}%`;
  return (
    <PressBox
      ref={ref}
      testID={testID}
      aria-label={label}
      moment="press"
      pressedFill="transparent"
      radius={token.radius}
      // Yürüyen hareketi bitiren dokunuş ikinci kez içeri sokmaz. Aynı şehirde hareket bir daha oynamaz.
      onPress={() => {
        if (phase !== 'idle') return;
        // Dar pencerede şehre karakter yürür; maskotu olmayan markada kapı doğrudan açılır.
        if (reduced || seen === city || (!hasCharacter && !isWide)) enter();
        else setPhase('entering');
      }}
      style={[styles.window, { width: token.width[size] }, rowItem, style]}
    >
      <View aria-hidden style={[styles.scene, { borderRadius: token.radius }]} onLayout={({ nativeEvent }) => setWidth((last) => Math.round(nativeEvent.layout.width) || last)}>
        <Animated.View style={[StyleSheet.absoluteFill, { transformOrigin: origin }, isWide && phase === 'inside' && inside, isWide && entering && animate([zoom, motion])]}>
          {width > 0 && (
            <Lit on={isWide}>
              {isWide ? <EmblemWindow city={city} width={width} base={token.emblem} /> : <EmblemPrint size={width} color={token.emblem} segments={[token.day.morning, token.day.noon, token.day.afternoon, token.day.evening]} />}
            </Lit>
          )}
          {width > 0 && (
            // Büyüyen ad pencerenin kenarında kesilmesin: şehre girilirken silinir.
            <Animated.View style={[styles.label, (!isInside || (isWide && phase === 'inside')) && { opacity: t.opacity.hidden }, isWide && isInside && entering && animate([fadeOut, t.motion.fade])]}>
              <View style={styles.ruler}>
                <Text onLayout={({ nativeEvent }) => setWord(nativeEvent.layout.width)} style={nameType}>
                  {name.replaceAll(' ', '\n')}
                </Text>
              </View>
              <Text onLayout={({ nativeEvent }) => setTall(nativeEvent.layout.height)} style={[nameType, styles.name, { color: token.text }]}>
                {name}
              </Text>
            </Animated.View>
          )}
        </Animated.View>
        {isWide && phase !== 'idle' && (
          <Animated.View style={[StyleSheet.absoluteFill, entering && animate([arrive, motion], [reveal, motion])]}>
            <Image source={cityViewSources[city] as never} resizeMode="stretch" accessible={false} style={viewAt(own, scale)} />
          </Animated.View>
        )}
        {entering && !isWide && (
          <View style={styles.character}>
            {/* Karakter pencerenin bir ucundan girer, öbür ucundan çıkar. */}
            <CharacterStage motion="pass-by" size="lg" alt="" onEnd={enter} style={styles.across} />
          </View>
        )}
      </View>
      {!isInside && (
        <Text aria-hidden style={[belowType, styles.name, { marginTop: Number(belowType.marginTop ?? 0) + token.textGap, color: t.text.default }]}>
          {name}
        </Text>
      )}
    </PressBox>
  );
}

const percent = (part: number, whole: number) => `${(part / whole) * 100}%` as const;
/** Şehrin çizimi içeri girilmiş hâlde: parçanın ortası pencerenin ortasındadır. */
const viewAt = ({ segment, view }: WindowSegment, scale: number) =>
  ({
    position: 'absolute',
    left: percent(windowWidth / 2 + (view.x - segment.cx) * scale, windowWidth),
    top: percent(windowHeight / 2 + (view.y - segment.cy) * scale, windowHeight),
    width: percent(view.width * scale, windowWidth),
    height: percent(view.height * scale, windowHeight),
  }) as const;

const label = windowLabel ?? { x: 0.5, y: 0.5, width: 1, height: 1 };
const styles = StyleSheet.create({
  window: { maxWidth: '100%' },
  // Oran içteki kutudadır. Dıştakinde dursaydı Yoga yüksekliği daralmadan önceki genişlikten hesaplardı.
  scene: { width: '100%', aspectRatio: windowWidth / windowHeight, overflow: 'hidden' },
  // Ad amblemin gövdesinde ortalanır. Kutu yazıya ayrılan yerden biraz uzundur, iki satır da ortada kalır.
  label: { position: 'absolute', left: percent(label.x - label.width / 2, 1), width: percent(label.width, 1), top: percent(label.y - 0.25, 1), height: '50%', justifyContent: 'center' },
  name: { textAlign: 'center' },
  // Yalnızca ölçülür, görünmez. Kabı gövdeden çok geniştir, kelime satır başında bölünmez.
  ruler: { position: 'absolute', width: '1000%', alignItems: 'flex-start', opacity: 0 },
  character: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center' },
  across: { width: '100%' },
});
