import { useEffect, useEffectEvent, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import {
  isStamped,
  isWalked,
  JourneyMapTexts,
  journeyRoad,
  letterWidth,
  longestWord,
  printsPerRoad,
  roadColumn,
  characterSpot,
  useJourney,
  useMessages,
  type JourneyMapProps as CoreJourneyMapProps,
  type Road,
} from '@ds/core';
import { hasCharacter } from '@ds/brand';
import { CheckIcon } from '@ds/icons';
import { characterMotions } from '@ds/motion';
import { Icon } from '../Icon/Icon.tsx';
import { Stamp } from '../Stamp/Stamp.tsx';
import { Surface } from '../Surface/Surface.tsx';
import { CharacterStage } from '../CharacterStage/CharacterStage.tsx';
import { Announce } from '../internal/announce.tsx';
import { cx } from '../internal/cx.ts';
import { useInterrupt } from '../internal/interrupt.ts';
import { EmblemGlyph } from '../internal/emblem.tsx';
import { showInMiddle } from '../internal/pinned.ts';
import { usePress } from '../internal/press.ts';
import { useReducedMotion } from '../internal/reduced-motion.ts';
import { StampShape } from '../internal/stamp-shape.tsx';
import type { WebProps } from '../internal/web-props.ts';

export interface JourneyMapProps extends CoreJourneyMapProps, WebProps<HTMLDivElement> {}

type Place = { x: number; y: number; turn?: number };

/** Karakterin boyu ve bastığı çizgi kendi çiziminden gelir. */
const stands = hasCharacter ? characterMotions.breathe.trim : undefined;

/** Ölçüler yolun genişliğinin yüzdesidir, dikeyde de: harita daralınca yol bozulmadan küçülür. */
const part = (road: Road, value: number) => Math.round((value / road.width) * 10000) / 100;
const spotIn = (shape: 'tall' | 'wide', road: Road, { x, y, turn = 0 }: Place) => ({ [`--_${shape}-x`]: part(road, x), [`--_${shape}-y`]: part(road, y), [`--_${shape}-turn`]: turn });

export function JourneyMap({ label, stops, current, reached, onPressStop, scrollToCurrent = false, onArrive, testID, className, id, ref }: JourneyMapProps) {
  const messages = useMessages(JourneyMapTexts);
  const reduced = useReducedMotion();
  const [arrived, setArrived] = useState<string | null>(null);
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
      setArrived(stop.name);
      onArrive?.(stop.id);
    },
  });
  useInterrupt(trip.isWalking, trip.arrive);
  const list = useRef<HTMLOListElement>(null);
  const open = useEffectEvent(() => {
    const stop = scrollToCurrent && list.current?.children[here];
    if (stop) showInMiddle(stop);
  });
  useEffect(() => open(), []);

  const [tall, wide] = [journeyRoad(stops.length, 'tall', stands), journeyRoad(stops.length, 'wide', stands)];
  const [characterTall, characterWide] = [characterSpot(tall, trip, steps), characterSpot(wide, trip, steps)];
  // Telefonda ve geniş kapta yolun biçimi başkadır. İkisi de yazılır, hangisinin geçerli olduğunu kabın genişliği seçer.
  const spot = (inTall: Place | undefined, inWide: Place) => ({ ...(inTall && spotIn('tall', tall, inTall)), ...spotIn('wide', wide, inWide) }) as CSSProperties;
  const sizes = {
    '--_tall-place': part(tall, tall.stop),
    '--_tall-print': part(tall, tall.print),
    '--_tall-character': part(tall, tall.character),
    '--_tall-floor': part(tall, tall.floor),
    '--_wide-place': part(wide, wide.stop),
    '--_wide-print': part(wide, wide.print),
    '--_wide-character': part(wide, wide.character),
    '--_wide-floor': part(wide, wide.floor),
    '--_wide-columns': wide.width / roadColumn,
    // Bütün adlar aynı boydadır: en uzun kelime neye sığıyorsa öbürleri de ona iner.
    '--_longest': longestWord(stops.map(({ name }) => name).join(' ')) * letterWidth,
  } as CSSProperties;
  return (
    <div ref={ref} id={id} className={cx('ds-journey-map', className)} data-testid={testID}>
      <Surface tone="brand" padding="md" rounded>
        <div className="ds-journey-map__road ds-scope" data-theme="dark" data-arrived={arrived !== null || undefined} style={sizes}>
          {wide.prints.map((prints, road) =>
            prints.map((print, index) => {
              // Alt sıraya dönen yol geniş kapta daha uzundur; aradaki izler telefonda çizilmez.
              const every = prints.length / printsPerRoad;
              const inTall = index % every === 0 ? tall.prints[road]![index / every] : undefined;
              return (
                <span
                  key={`${road}-${index}`}
                  className="ds-journey-map__print"
                  data-extra={!inTall || undefined}
                  data-walked={isWalked(trip, road, index, prints.length) || undefined}
                  style={spot(inTall, print)}
                  aria-hidden="true"
                >
                  <EmblemGlyph flat />
                </span>
              );
            }),
          )}
          <ol ref={list} className="ds-journey-map__stops" aria-label={label}>
            {stops.map(({ id: stop, name, city }, index) => {
              const status = trip.status(index);
              const stamped = isStamped(trip, index);
              const face = (
                <>
                  <span className="ds-hidden">{messages[status](name)}</span>
                  <span className="ds-journey-map__place" aria-hidden="true">
                    {city ? <Stamp city={city} state={stamped ? 'stamped' : 'empty'} decorative /> : <PlainPlace full={stamped} />}
                  </span>
                  <span className="ds-journey-map__name" aria-hidden="true">
                    {name}
                  </span>
                </>
              );
              const canPress = onPressStop && (status === 'done' || status === 'current');
              return (
                <li key={stop} className="ds-journey-map__stop" data-status={status} style={spot(tall.stops[index], wide.stops[index]!)}>
                  {canPress ? <Press onPress={() => onPressStop(stop)}>{face}</Press> : <div className="ds-journey-map__face">{face}</div>}
                </li>
              );
            })}
          </ol>
          <div className="ds-journey-map__walker" style={{ ...spot(characterTall, characterWide), '--_tall-face': characterTall.faces, '--_wide-face': characterWide.faces } as CSSProperties} aria-hidden="true">
            {/* Nerede olduğunu karakter gösterir; maskotu olmayan markada amblem. */}
            <div className="ds-journey-map__character">{hasCharacter ? <CharacterStage motion={trip.isWalking ? 'walk' : 'breathe'} size="sm" alt="" /> : <EmblemGlyph flat />}</div>
          </div>
        </div>
      </Surface>
      {arrived !== null && <Announce text={messages.arrived(arrived)} />}
    </div>
  );
}

/** Damgası çizilmemiş durak: aynı biçim, düz. Gelineni dolar ve tik taşır. */
const PlainPlace = ({ full }: { full: boolean }) => (
  <span className="ds-journey-map__plain" data-full={full || undefined}>
    <StampShape waiting={!full} />
    {full && <Icon icon={CheckIcon} size="lg" tone="inherit" />}
  </span>
);

function Press({ onPress, children }: { onPress: () => void; children: ReactNode }) {
  const { props } = usePress({ onPress });
  return (
    <button {...props} type="button" className="ds-press ds-journey-map__face">
      {children}
    </button>
  );
}
