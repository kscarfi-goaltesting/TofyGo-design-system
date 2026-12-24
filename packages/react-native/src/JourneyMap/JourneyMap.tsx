import { useEffect, useMemo, useRef, useState, type ComponentRef, type ReactNode } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { isStamped, isWalked, JourneyMapTexts, journeyRoad, printSize, printsPerRoad, stampBox, stampOutline, stopSize, tallWidth, tofySpot, useJourney, useMessages, type JourneyMapProps as CoreJourneyMapProps, type Spot } from '@tofygo/core';
import { overrideColors, type Tokens } from '@tofygo/tokens/native';
import { Stamp } from '../Stamp/Stamp.tsx';
import { Surface } from '../Surface/Surface.tsx';
import { TokensContext, useReducedMotion, useTokens } from '../TofyProvider/context.ts';
import { TofyStage } from '../TofyStage/TofyStage.tsx';
import { announce } from '../internal/announce.ts';
import { useAtLeast } from '../internal/container.tsx';
import { useInterrupt } from '../internal/interrupt.tsx';
import { animate, fade, settleFrom, transition } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { PawPrint, pawRatio } from '../internal/paw.tsx';
import { PressBox } from '../internal/press.tsx';
import { fromTokens } from '../internal/styles.ts';

export interface JourneyMapProps extends CoreJourneyMapProps, NativeProps {}

/** Damganın boş yeri mor zeminde de okunsun diye yazının rengini alır. */
const roadTokens = fromTokens((t: Tokens) => overrideColors(t, { 'border.emptyStamp': t.text.default, 'fill.progress.empty': t.tone.passport.paw }));
const settle = fromTokens((t) => settleFrom(t.scale.mark));

export function JourneyMap({ testID, style, ref, ...map }: JourneyMapProps) {
  return (
    <View ref={ref} testID={testID} style={style}>
      <Surface tone="passport" padding="md" rounded>
        <RoadScope>
          <Road {...map} />
        </RoadScope>
      </Surface>
    </View>
  );
}

const RoadScope = ({ children }: { children: ReactNode }) => <TokensContext value={roadTokens(useTokens())}>{children}</TokensContext>;

function Road({ label, stops, current, reached, onPressStop, onArrive }: CoreJourneyMapProps) {
  const messages = useMessages(JourneyMapTexts);
  const reduced = useReducedMotion();
  const t = useTokens();
  const token = t.journeyMap;
  const isWide = useAtLeast('md');
  const view = useRef<ComponentRef<typeof ScrollView>>(null);
  const [seen, setSeen] = useState(0);
  const [arrived, setArrived] = useState(false);
  const steps = reduced ? 1 : printsPerRoad;
  const indexOf = (stop: string) => Math.max(0, stops.findIndex((item) => item.id === stop));
  const here = indexOf(current);
  const trip = useJourney({
    stopCount: stops.length,
    current: here,
    reached: reached === undefined ? undefined : indexOf(reached),
    steps,
    onArrive: (index) => {
      const stop = stops[index];
      if (!stop) return;
      setArrived(true);
      announce(messages.arrived(stop.name));
      onArrive?.(stop.id);
    },
  });
  useInterrupt(trip.isWalking, trip.arrive);

  const count = stops.length;
  const road = useMemo(() => journeyRoad(count, isWide ? 'wide' : 'tall'), [count, isWide]);
  // Telefonda harita kabın genişliğine uyar ve yol onunla küçülür. Geniş kapta boyu sabittir, sığmazsa yana kayar.
  const scale = isWide ? 1 : Math.min(seen || token.maxWidth, token.maxWidth) / tallWidth;
  const [width, height] = [road.width * scale, road.height * scale];
  const [place, paw] = [stopSize * scale, printSize * scale];

  // Uzun yol yana kayar: çocuğun bulunduğu durak görünür yerde başlar.
  const middle = ((road.stops[here]?.x ?? 0) / 100) * width;
  useEffect(() => {
    if (isWide && seen > 0 && width > seen) view.current?.scrollTo({ x: Math.max(0, middle - seen / 2), animated: false });
  }, [isWide, middle, seen, width]);

  const at = ({ x, y }: Pick<Spot, 'x' | 'y'>, box: number, boxHeight = box) => ({ left: (x / 100) * width - box / 2, top: (y / 100) * height - boxHeight / 2 });
  const tofy = tofySpot(road, trip, steps);

  const drawing = (
    <View style={[styles.road, { width, height }]}>
      {road.prints.map((prints, index) =>
        prints.map((print, step) => (
          <Animated.View
            key={`${index}-${step}`}
            aria-hidden
            style={[styles.print, at(print, paw, paw / pawRatio), { opacity: isWalked(trip, index, step) ? 1 : t.opacity.rest, transform: [{ rotate: `${print.turn}deg` }] }, transition(t.motion.fade, 'opacity')]}
          >
            <PawPrint size={paw} color={token.walked} />
          </Animated.View>
        )),
      )}
      <View role="list" aria-label={label} style={styles.stops}>
        {stops.map(({ id, name, city }, index) => {
          const status = trip.status(index);
          const stamped = isStamped(trip, index);
          const said = messages[status](name);
          const canPress = onPressStop && (status === 'done' || status === 'current');
          const face = (
            // Varınca sıradaki durak bir kez belirir: şimdi nereye? Uzak duraklar geride durur, adları okunur kalır.
            <Animated.View style={[styles.place, { opacity: status === 'ahead' ? t.opacity.waiting : 1 }, arrived && status === 'next' && animate([settle(t), t.motion.place], [fade, t.motion.fade])]}>
              {city ? <Stamp city={city} state={stamped ? 'stamped' : 'empty'} decorative style={{ width: place }} /> : <PlainPlace size={place} full={stamped} />}
            </Animated.View>
          );
          return (
            <View key={id} role="listitem" style={[styles.stop, at(road.stops[index]!, place), { width: place }]}>
              {canPress ? (
                <PressBox onPress={() => onPressStop(id)} aria-label={said} pressedFill="transparent" radius={place * 0.3} style={{ height: place }}>
                  {face}
                </PressBox>
              ) : (
                <View accessible role="img" aria-label={said} style={{ height: place }}>
                  {face}
                </View>
              )}
              <Text aria-hidden style={[t.type.bodyStrong, styles.name, { top: place + token.textGap, color: t.text.default, left: -place / 4, right: -place / 4 }]}>
                {name}
              </Text>
            </View>
          );
        })}
      </View>
      <Animated.View aria-hidden style={[styles.walker, { width: token.stop, height: token.stop, marginLeft: -token.stop / 2, marginTop: -token.stop / 2, transform: [{ translateX: (tofy.x / 100) * width }, { translateY: (tofy.y / 100) * height }] }, transition(t.motion.trace, 'transform')]}>
        <View style={{ transform: [{ scaleX: tofy.faces }] }}>
          <TofyStage motion={trip.isWalking ? 'walk' : 'breathe'} size="sm" alt="" />
        </View>
      </Animated.View>
    </View>
  );

  return (
    <View onLayout={({ nativeEvent }) => setSeen(Math.round(nativeEvent.layout.width))}>
      {isWide ? (
        <ScrollView ref={view} horizontal persistentScrollbar tabIndex={width > seen ? 0 : undefined} contentContainerStyle={styles.middle}>
          {drawing}
        </ScrollView>
      ) : (
        drawing
      )}
    </View>
  );
}

/** Damgası çizilmemiş durak: aynı biçim, düz. */
function PlainPlace({ size, full }: { size: number; full: boolean }) {
  const t = useTokens();
  const token = t.stamp;
  const unit = stampBox / size;
  return (
    <View style={[styles.plain, { width: size, height: size }]}>
      <Svg style={StyleSheet.absoluteFill} width="100%" height="100%" viewBox={`0 0 ${stampBox} ${stampBox}`}>
        <Path d={stampOutline} {...(full ? { fill: t.journeyMap.here } : { fill: 'none', stroke: token.border, strokeWidth: token.line.md * unit, strokeDasharray: [token.dash * unit, token.dashGap * unit] })} />
      </Svg>
      <PawPrint size={size * 0.4} color={t.journeyMap.place} />
    </View>
  );
}

const styles = StyleSheet.create({
  road: { alignSelf: 'center' },
  middle: { flexGrow: 1, justifyContent: 'center' },
  stops: { ...StyleSheet.absoluteFill },
  stop: { position: 'absolute' },
  print: { position: 'absolute' },
  place: { width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center' },
  plain: { alignItems: 'center', justifyContent: 'center' },
  name: { position: 'absolute', textAlign: 'center' },
  walker: { position: 'absolute', left: 0, top: 0, pointerEvents: 'none' },
});
