import { useState, type CSSProperties, type ReactNode } from 'react';
import {
  isStamped,
  isWalked,
  JourneyMapTexts,
  journeyRoad,
  longestWord,
  printsPerRoad,
  roadColumn,
  stampBox,
  stampOutline,
  stopNameLetter,
  tofySpot,
  useJourney,
  useMessages,
  type JourneyMapProps as CoreJourneyMapProps,
  type Road,
} from '@tofygo/core';
import { Stamp } from '../Stamp/Stamp.tsx';
import { Surface } from '../Surface/Surface.tsx';
import { TofyStage } from '../TofyStage/TofyStage.tsx';
import { Announce } from '../internal/announce.tsx';
import { cx } from '../internal/cx.ts';
import { useInterrupt } from '../internal/interrupt.ts';
import { PawGlyph } from '../internal/paw.tsx';
import { usePress } from '../internal/press.ts';
import { useReducedMotion } from '../internal/reduced-motion.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface JourneyMapProps extends CoreJourneyMapProps, WebProps<HTMLDivElement> {}

type Place = { x: number; y: number; turn?: number };

/** Ölçüler yolun genişliğinin yüzdesidir, dikeyde de: harita daralınca yol bozulmadan küçülür. */
const part = (road: Road, value: number) => Math.round((value / road.width) * 10000) / 100;
const spotIn = (shape: 'tall' | 'wide', road: Road, { x, y, turn = 0 }: Place) => ({ [`--_${shape}-x`]: part(road, x), [`--_${shape}-y`]: part(road, y), [`--_${shape}-turn`]: turn });

export function JourneyMap({ label, stops, current, reached, onPressStop, onArrive, testID, className, id, ref }: JourneyMapProps) {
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

  const tall = journeyRoad(stops.length, 'tall');
  const wide = journeyRoad(stops.length, 'wide');
  const [tofyTall, tofyWide] = [tofySpot(tall, trip, steps), tofySpot(wide, trip, steps)];
  // Telefonda ve geniş kapta yolun biçimi başkadır. İkisi de yazılır, hangisinin geçerli olduğunu kabın genişliği seçer.
  const spot = (inTall: Place | undefined, inWide: Place) => ({ ...(inTall && spotIn('tall', tall, inTall)), ...spotIn('wide', wide, inWide) }) as CSSProperties;
  const sizes = {
    '--_tall-place': part(tall, tall.stop),
    '--_tall-print': part(tall, tall.print),
    '--_wide-place': part(wide, wide.stop),
    '--_wide-print': part(wide, wide.print),
    '--_wide-columns': wide.width / roadColumn,
    // Bütün adlar aynı boydadır: en uzun kelime neye sığıyorsa öbürleri de ona iner.
    '--_longest': longestWord(stops.map(({ name }) => name).join(' ')) * stopNameLetter,
  } as CSSProperties;
  return (
    <div ref={ref} id={id} className={cx('tg-journey-map', className)} data-testid={testID}>
      <Surface tone="passport" padding="md" rounded>
        <div className="tg-journey-map__road tg-scope" data-theme="dark" data-arrived={arrived !== null || undefined} style={sizes}>
          {wide.prints.map((prints, road) =>
            prints.map((print, index) => {
              // Alt sıraya dönen yol geniş kapta daha uzundur; aradaki izler telefonda çizilmez.
              const every = prints.length / printsPerRoad;
              const inTall = index % every === 0 ? tall.prints[road]![index / every] : undefined;
              return (
                <span
                  key={`${road}-${index}`}
                  className="tg-journey-map__print"
                  data-extra={!inTall || undefined}
                  data-walked={isWalked(trip, road, index, prints.length) || undefined}
                  style={spot(inTall, print)}
                  aria-hidden="true"
                >
                  <PawGlyph flat />
                </span>
              );
            }),
          )}
          <ol className="tg-journey-map__stops" aria-label={label}>
            {stops.map(({ id: stop, name, city }, index) => {
              const status = trip.status(index);
              const stamped = isStamped(trip, index);
              const face = (
                <>
                  <span className="tg-hidden">{messages[status](name)}</span>
                  <span className="tg-journey-map__place" aria-hidden="true">
                    {city ? <Stamp city={city} state={stamped ? 'stamped' : 'empty'} decorative /> : <PlainPlace full={stamped} />}
                  </span>
                  <span className="tg-journey-map__name" aria-hidden="true">
                    {name}
                  </span>
                </>
              );
              const canPress = onPressStop && (status === 'done' || status === 'current');
              return (
                <li key={stop} className="tg-journey-map__stop" data-status={status} style={spot(tall.stops[index], wide.stops[index]!)}>
                  {canPress ? <Press onPress={() => onPressStop(stop)}>{face}</Press> : <div className="tg-journey-map__face">{face}</div>}
                </li>
              );
            })}
          </ol>
          <div className="tg-journey-map__walker" style={{ ...spot(tofyTall, tofyWide), '--_tall-face': tofyTall.faces, '--_wide-face': tofyWide.faces } as CSSProperties} aria-hidden="true">
            <div className="tg-journey-map__tofy">
              <TofyStage motion={trip.isWalking ? 'walk' : 'breathe'} size="sm" alt="" />
            </div>
          </div>
        </div>
      </Surface>
      {arrived !== null && <Announce text={messages.arrived(arrived)} />}
    </div>
  );
}

/** Damgası çizilmemiş durak: aynı biçim, düz. */
const PlainPlace = ({ full }: { full: boolean }) => (
  <span className="tg-journey-map__plain" data-full={full || undefined}>
    <svg viewBox={`0 0 ${stampBox} ${stampBox}`} focusable="false">
      <path d={stampOutline} />
    </svg>
    <PawGlyph flat />
  </span>
);

function Press({ onPress, children }: { onPress: () => void; children: ReactNode }) {
  const { props } = usePress({ onPress });
  return (
    <button {...props} type="button" className="tg-press tg-journey-map__face">
      {children}
    </button>
  );
}
