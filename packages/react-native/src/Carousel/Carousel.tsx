import { use, useEffect, useEffectEvent, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { FlatList, Platform, StyleSheet, Text, View, type HostInstance, type NativeScrollEvent, type NativeSyntheticEvent } from 'react-native';
import Animated from 'react-native-reanimated';
import { carouselFit, carouselIndexAt, CarouselTexts, commonTexts, useCarousel, useMessages, type CarouselProps as CoreCarouselProps } from '@ds/core';
import { ChevronLeftIcon, ChevronRightIcon } from '@ds/icons';
import { IconButton } from '../IconButton/IconButton.tsx';
import { useReducedMotion, useTokens } from '../AppProvider/context.ts';
import { announce } from '../internal/announce.ts';
import { RowContext, SideContext } from '../internal/container.tsx';
import { noRing, useScrollRing } from '../internal/focus-ring.tsx';
import { transition, transitions } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';

export interface CarouselProps extends CoreCarouselProps, NativeProps {}
type Item = CarouselProps['items'][number];

/** Kaydırma bu kadar susarsa durmuş sayılır. */
const STILL = 120;
/** Butonla başlatılan kayma yavaş telefonda geç başlar: ilk karesi bu kadar beklenir. */
const START = 1000;
/** Bundan çok durak varsa nokta sayılamaz, yerine "3 / 12" yazar. */
const MOST_DOTS = 8;

export function Carousel({ label, items, value, defaultValue, onChange, testID, style, ref }: CarouselProps) {
  const messages = useMessages(CarouselTexts);
  const common = useMessages(commonTexts);
  const t = useTokens();
  const token = t.carousel;
  const reduced = useReducedMotion();
  const list = useRef<FlatList<Item>>(null);
  const [width, setWidth] = useState(0);
  /** Kartların telefonda kapladığı uzunluk. */
  const [room, setRoom] = useState(0);
  const { card, perView } = carouselFit({ count: items.length, room: width, item: token.item, least: token.least, gap: token.gap, peek: token.peek });
  const step = card + token.gap;
  // Ekranın kenarına kadar uzanır; yanında başka parça varsa ya da bir kartın içindeyse yalnızca odak çizgisine yer açar.
  const edge = use(SideContext);
  const alone = use(RowContext) === false;
  const side = Math.max(token.bleed, alone ? edge : 0);
  const { index, last, canPrevious, canNext, go } = useCarousel({ count: items.length, perView, index: value, defaultIndex: defaultValue, onIndexChange: onChange });
  /** Parmak kaydırırken önünden geçilen kart. Uygulamaya ancak durunca söylenir. */
  const [passing, setPassing] = useState<number | null>(null);
  /** Her duruşta artar: uygulama değişikliği kabul etmediyse kart yerine döner. */
  const [stops, setStops] = useState(0);
  const target = useRef<number | null>(null);
  const offset = useRef(0);
  const still = useRef<ReturnType<typeof setTimeout>>(undefined);
  const placed = useRef(0);
  const at = passing ?? index;
  const end = Math.max(0, items.length * step - token.gap - width);
  const to = Math.min(index * step, end);
  // Android kaydırma emrini kartlardan önce işler. Kap büyürken verilen emir eski kartlara göre kısalır, yer açılınca yeniden verilir.
  const isLaid = room + 1 >= to + width + 2 * side;

  const indexNow = () => carouselIndexAt(offset.current, step, items.length, perView, end);
  /** Kaydırma susunca bir kez çalışır. Yeni kayma öncekinin saatini de durdurur, yoksa eski saat yeni hedefi siler. */
  const waitForRest = (after: number) => {
    clearTimeout(still.current);
    still.current = setTimeout(() => {
      const programmed = target.current !== null;
      target.current = null;
      setPassing(null);
      if (programmed) return;
      if (indexNow() !== index) go(indexNow());
      setStops((count) => count + 1);
    }, after);
  };
  const waitForStart = useEffectEvent(() => waitForRest(START));

  useEffect(() => {
    if (width === 0) return;
    if (Math.abs(offset.current - to) > 1) {
      target.current = index;
      waitForStart();
      // İlk çizimde ve kap değişince kart yerine konur; yalnızca kart değişince kayarak gelir.
      list.current?.scrollToOffset({ offset: to, animated: placed.current === width && !reduced });
    }
    if (isLaid) placed.current = width;
  }, [index, stops, to, width, isLaid, reduced]);

  useEffect(() => () => clearTimeout(still.current), []);

  const onScroll = ({ nativeEvent }: NativeSyntheticEvent<NativeScrollEvent>) => {
    offset.current = nativeEvent.contentOffset.x;
    if (target.current === null) setPassing(indexNow());
    waitForRest(STILL);
  };
  // Kayan alan dışarı taşar, altı kabın hizasındadır.
  const { focus, ring } = useScrollRing({ top: -token.bleed, left: -side, right: -side, bottom: 0, borderRadius: t.radius.card });
  const saying = (item: Item, position: number) => `${item.label}, ${messages.position(position + 1, items.length)}`;
  const move = (to: number) => {
    setPassing(null);
    go(to);
    const next = items[to];
    if (next) announce(saying(next, to));
  };
  return (
    <View ref={ref} testID={testID} role="region" aria-label={label} style={[styles.root, { gap: token.controlsGap - token.bleed }, style]}>
      {/* Genişlik payın dışında ölçülür: kayan alan dışarı taşar. */}
      <View onLayout={({ nativeEvent }) => setWidth(nativeEvent.layout.width)}>
        {/* Liste kartlarıyla birlikte doğar: boş listeye verilen kaydırma emri Android'de kaybolur, ilk kart açık kalırdı. */}
        {width > 0 && (
          <FlatList
            ref={list}
            data={items}
            keyExtractor={(item) => item.id}
            renderItem={({ item, index: position }) => (
              <Slide label={saying(item, position)} width={card} hidden={position < index || position >= index + perView}>
                {item.content}
              </Slide>
            )}
            extraData={[index, perView, card]}
            getItemLayout={(_data, position) => ({ length: step, offset: step * position, index: position })}
            horizontal
            tabIndex={last > 0 ? 0 : undefined}
            {...focus}
            showsHorizontalScrollIndicator={false}
            scrollEnabled={last > 0}
            snapToInterval={step}
            decelerationRate="fast"
            // Hızlı çekiş tek kart geçirir.
            disableIntervalMomentum
            onContentSizeChange={setRoom}
            onScroll={onScroll}
            onScrollBeginDrag={() => {
              target.current = null;
            }}
            scrollEventThrottle={16}
            style={[noRing, { marginTop: -token.bleed, marginHorizontal: -side }]}
            contentContainerStyle={{ gap: token.gap, paddingVertical: token.bleed, paddingHorizontal: side }}
          />
        )}
        {ring}
      </View>
      {last > 0 && (
        <View style={[styles.controls, { gap: token.controlsGap }]}>
          <IconButton icon={ChevronLeftIcon} label={common.previous} variant="secondary" shape="pill" disabled={!canPrevious} onPress={() => move(index - 1)} />
          {last < MOST_DOTS ? (
            <View aria-hidden style={[styles.dots, { gap: token.dot, paddingHorizontal: (token.dotWide - token.dot) / 2 }]}>
              {Array.from({ length: last + 1 }, (_, dot) => (
                <Dot key={dot} side={Math.sign(dot - at)} />
              ))}
            </View>
          ) : (
            <Text aria-hidden style={[token.count, { color: token.countText }]}>
              {messages.short(at + 1, last + 1)}
            </Text>
          )}
          <IconButton icon={ChevronRightIcon} label={common.next} variant="secondary" shape="pill" disabled={!canNext} onPress={() => move(index + 1)} />
        </View>
      )}
    </View>
  );
}

/** Ucu görünen kart da kapalıdır: ekran okuyucu yarım karta girmez, dokunuş kaydırmaya gider. Kısa yazılı kart da en uzununun boyundadır. */
function Slide({ label, width, hidden, children }: { label: string; width: number; hidden: boolean; children: ReactNode }) {
  const slide = useRef<HostInstance>(null);
  // Web görünümünde gizli kartın butonları Tab ile odak almasın.
  useLayoutEffect(() => {
    if (Platform.OS === 'web' && slide.current) (slide.current as unknown as HTMLElement).inert = hidden;
  }, [hidden]);
  return (
    <View ref={slide} role="group" aria-label={label} aria-hidden={hidden} style={[{ width }, hidden && styles.closed]}>
      <RowContext value="cell">{children}</RowContext>
    </View>
  );
}

/** Aralık hep bir nokta kadardır. Bulunulan nokta genişler, öbürleri iki yana açılıp ona yer verir. `side`: bulunulanın solunda -1, sağında 1. */
function Dot({ side }: { side: number }) {
  const t = useTokens();
  const token = t.carousel;
  const radius = t.radius.bar;
  const aside = (token.dotWide - token.dot) / 2;
  const current = side === 0;
  return (
    <Animated.View
      style={[{ width: token.dot, height: token.dot, borderRadius: radius, backgroundColor: token.dotFill, transform: [{ translateX: side * aside }] }, transition(t.motion.open, 'transform')]}
    >
      <Animated.View
        style={[
          styles.wide,
          { left: -aside, right: -aside, borderRadius: radius, backgroundColor: token.dotCurrent, opacity: current ? 1 : 0, transform: [{ scaleX: current ? 1 : token.dotScale }] },
          transitions([t.motion.open, 'transform'], [t.motion.fade, 'opacity']),
        ]}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: { width: '100%' },
  controls: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  dots: { flexDirection: 'row' },
  wide: { position: 'absolute', top: 0, bottom: 0 },
  closed: { pointerEvents: 'none' },
});
