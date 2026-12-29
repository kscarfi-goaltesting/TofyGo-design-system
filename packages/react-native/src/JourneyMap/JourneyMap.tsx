import { use, useEffect, useEffectEvent, useMemo, useRef, useState, type ReactNode } from 'react';
import { StyleSheet, Text, useWindowDimensions, View, type HostInstance, type TextStyle } from 'react-native';
import Animated from 'react-native-reanimated';
import {
  isStamped,
  isWalked,
  JourneyMapTexts,
  journeyRoad,
  printsPerRoad,
  roadColumn,
  stopNameRoom,
  characterSpot,
  useJourney,
  useMessages,
  wordScale,
  type JourneyMapProps as CoreJourneyMapProps,
  type Spot,
} from '@ds/core';
import { hasCharacter } from '@ds/brand';
import { CheckIcon } from '@ds/icons';
import { characterMotions } from '@ds/motion';
import { overrideColors, type Tokens, type TypeStyle } from '@ds/tokens/native';
import { Icon } from '../Icon/Icon.tsx';
import { Stamp } from '../Stamp/Stamp.tsx';
import { Surface } from '../Surface/Surface.tsx';
import { TokensContext, useReducedMotion, useTokens } from '../AppProvider/context.ts';
import { CharacterStage } from '../CharacterStage/CharacterStage.tsx';
import { announce } from '../internal/announce.ts';
import { RowContext, useAtLeast, useBasisItem } from '../internal/container.tsx';
import { InkContext } from '../internal/ink.ts';
import { useInterrupt } from '../internal/interrupt.tsx';
import { animate, fade, settleFrom, transition } from '../internal/motion.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { EmblemPrint, emblemRatio } from '../internal/emblem.tsx';
import { PressBox } from '../internal/press.tsx';
import { RevealContext } from '../internal/screen.ts';
import { StampShape } from '../internal/stamp-shape.tsx';
import { fromTokens } from '../internal/styles.ts';
import { useTextScale } from '../internal/text-scale.ts';
import { fitType } from '../internal/whole-words.ts';

export interface JourneyMapProps extends CoreJourneyMapProps, NativeProps {}

/** Damganın boş yeri mor zeminde de okunsun diye yazının rengini alır. */
const roadTokens = fromTokens((t: Tokens) => overrideColors(t, { 'border.placeholder': t.text.default }));
const settle = fromTokens((t) => settleFrom(t.scale.mark));
/** Karakterin boyu ve bastığı çizgi kendi çiziminden gelir. */
const stands = hasCharacter ? characterMotions.breathe.trim : undefined;

export function JourneyMap({ testID, style, ref, ...map }: JourneyMapProps) {
  const place = useBasisItem(useTokens().size.content.narrow);
  return (
    <View ref={ref} testID={testID} style={[place, style]}>
      <RowContext value={false}>
        <Surface tone="brand" padding="md" rounded>
          <RoadScope>
            <Road {...map} />
          </RoadScope>
        </Surface>
      </RowContext>
    </View>
  );
}

const RoadScope = ({ children }: { children: ReactNode }) => <TokensContext value={roadTokens(useTokens())}>{children}</TokensContext>;

function Road({ label, stops, current, reached, onPressStop, scrollToCurrent = false, onArrive }: CoreJourneyMapProps) {
  const messages = useMessages(JourneyMapTexts);
  const reduced = useReducedMotion();
  const t = useTokens();
  const token = t.journeyMap;
  const { fontScale } = useWindowDimensions();
  const grown = useTextScale(t.type.bodyStrong.fontSize);
  const [seen, setSeen] = useState(0);
  // Geniş kapta yol sıra sıra kıvrılır. Yazı büyüdükçe adlar daha çok yer ister, eşik de onunla büyür.
  const isWide = useAtLeast('md') && (seen === 0 || seen >= t.breakpoint.sm * grown);
  const [arrived, setArrived] = useState(false);
  const steps = reduced ? 1 : printsPerRoad;
  const indexOf = (stop: string) =>
    Math.max(
      0,
      stops.findIndex((item) => item.id === stop),
    );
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
  // Durağın yeri harita kabını ölçünce bellidir.
  const spot = useRef<HostInstance>(null);
  const reveal = use(RevealContext);
  const open = useEffectEvent(() => scrollToCurrent && reveal?.(spot.current, 'middle'));
  const measured = seen > 0;
  useEffect(() => {
    if (measured) open();
  }, [measured]);

  const count = stops.length;
  const road = useMemo(() => journeyRoad(count, isWide ? 'wide' : 'tall', stands), [count, isWide]);
  // Harita kabın genişliğine uyar: yol, damgalar ve izler birlikte küçülür.
  const widest = isWide ? (road.width / roadColumn) * token.column : token.maxWidth;
  const scale = Math.min(seen || widest, widest) / road.width;
  const [place, emblem] = [road.stop * scale, road.print * scale];
  // Ad durağından geniş olabilir; payı, yan sütuna kadar olan yerdir. Karakter onun dışında durur.
  const nameWidth = place * stopNameRoom;
  // Kelime ortadan bölünmez. Bütün adlar aynı boydadır: en uzun kelime neye sığıyorsa öbürleri de ona iner.
  const names = stops.map(({ name }) => name).join(' ');
  const nameType = fitType(t.type.bodyStrong, fontScale, wordScale(names, nameWidth, t.type.bodyStrong.fontSize * grown));
  // En alttaki durakların adı haritanın boyunu belirler: yazı büyüyünce son ad kesilmez.
  const lowest = stops.filter((_, index) => road.stops[index]!.y + road.stop / 2 === road.height).reduce((longest, { name }) => (name.length > longest.length ? name : longest), '');
  const walker = Math.max(token.character, road.character * scale);

  const at = ({ x, y }: Pick<Spot, 'x' | 'y'>, box: number, boxHeight = box) => ({ left: x * scale - box / 2, top: y * scale - boxHeight / 2 });
  const character = characterSpot(road, trip, steps);

  const drawing = (
    <View style={[styles.road, { width: road.width * scale, minHeight: road.floor * scale, paddingTop: road.height * scale + token.textGap }]}>
      <StopName type={nameType} width={nameWidth} style={styles.room}>
        {lowest}
      </StopName>
      {road.prints.map((prints, index) =>
        prints.map((print, step) => (
          <Animated.View
            key={`${index}-${step}`}
            aria-hidden
            style={[
              styles.print,
              at(print, emblem, emblem / emblemRatio),
              { opacity: isWalked(trip, index, step, prints.length) ? 1 : t.opacity.rest, transform: [{ rotate: `${print.turn}deg` }] },
              transition(t.motion.fade, 'opacity'),
            ]}
          >
            <EmblemPrint size={emblem} color={token.walked} />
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
            <>
              <Animated.View
                style={[
                  styles.place,
                  { height: place, opacity: status === 'ahead' ? t.opacity.waiting : 1 },
                  arrived && status === 'next' && animate([settle(t), t.motion.place], [fade, t.motion.fade]),
                ]}
              >
                {city ? <Stamp city={city} state={stamped ? 'stamped' : 'empty'} decorative style={{ width: place }} /> : <PlainPlace size={place} full={stamped} />}
              </Animated.View>
              <StopName type={nameType} width={nameWidth} style={{ marginTop: token.textGap, marginLeft: (place - nameWidth) / 2 }}>
                {name}
              </StopName>
            </>
          );
          return (
            <View key={id} ref={index === here ? spot : undefined} collapsable={false} role="listitem" style={[styles.stop, at(road.stops[index]!, place), { width: place }]}>
              {canPress ? (
                <PressBox onPress={() => onPressStop(id)} aria-label={said} pressedFill="transparent" radius={t.radius.card}>
                  {face}
                </PressBox>
              ) : (
                <View accessible role="img" aria-label={said}>
                  {face}
                </View>
              )}
            </View>
          );
        })}
      </View>
      <Animated.View
        aria-hidden
        style={[
          styles.walker,
          { width: walker, height: walker, marginLeft: -walker / 2, marginTop: -walker / 2, transform: [{ translateX: character.x * scale }, { translateY: character.y * scale }] },
          transition(t.motion.trace, 'transform'),
        ]}
      >
        <View style={{ transform: [{ scaleX: character.faces }] }}>
          {/* Nerede olduğunu karakter gösterir; maskotu olmayan markada amblem. */}
          {hasCharacter ? <CharacterStage motion={trip.isWalking ? 'walk' : 'breathe'} size="sm" alt="" style={{ width: walker, height: walker }} /> : <EmblemPrint size={walker * 0.6} color={token.here} />}
        </View>
      </Animated.View>
    </View>
  );

  return <View onLayout={({ nativeEvent }) => setSeen(Math.round(nativeEvent.layout.width))}>{drawing}</View>;
}

const StopName = ({ children, type, width, style }: { children: string; type: TypeStyle; width: number; style: TextStyle }) => (
  <Text aria-hidden style={[type, styles.name, { width, color: useTokens().text.default }, style]}>
    {children}
  </Text>
);

/** Damgası çizilmemiş durak: aynı biçim, düz. Gelineni dolar ve tik taşır. */
function PlainPlace({ size, full }: { size: number; full: boolean }) {
  const t = useTokens();
  return (
    <View style={styles.plain}>
      <StampShape waiting={!full} size={size} color={full ? t.journeyMap.here : t.stamp.border} />
      {full && (
        <View style={[StyleSheet.absoluteFill, styles.plain]}>
          <InkContext value={t.journeyMap.onHere}>
            <Icon icon={CheckIcon} size="lg" tone="inherit" />
          </InkContext>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  road: { alignSelf: 'center' },
  stops: { ...StyleSheet.absoluteFill },
  stop: { position: 'absolute' },
  print: { position: 'absolute' },
  place: { width: '100%', alignItems: 'center', justifyContent: 'center' },
  plain: { alignItems: 'center', justifyContent: 'center' },
  name: { textAlign: 'center' },
  // Görünmez: yalnızca yer açar.
  room: { alignSelf: 'center', opacity: 0 },
  walker: { position: 'absolute', left: 0, top: 0, alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' },
});
