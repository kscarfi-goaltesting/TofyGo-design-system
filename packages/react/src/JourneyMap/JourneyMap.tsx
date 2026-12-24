import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { isStamped, isWalked, JourneyMapTexts, journeyRoad, printsPerRoad, stampBox, stampOutline, tofySpot, useJourney, useMessages, type JourneyMapProps as CoreJourneyMapProps } from '@tofygo/core';
import { ScrollArea } from '../ScrollArea/ScrollArea.tsx';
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

type Place = { x: number; y: number };

/** Telefonda ve geniş kapta yolun biçimi başkadır. İkisi de yazılır, hangisinin geçerli olduğunu kabın genişliği seçer. */
const spot = (tall: Place & { turn?: number }, wide: Place & { turn?: number }) =>
  ({ '--_tall-x': tall.x, '--_tall-y': tall.y, '--_tall-turn': tall.turn ?? 0, '--_wide-x': wide.x, '--_wide-y': wide.y, '--_wide-turn': wide.turn ?? 0 }) as CSSProperties;

export function JourneyMap({ label, stops, current, reached, onPressStop, onArrive, testID, className, id, ref }: JourneyMapProps) {
  const messages = useMessages(JourneyMapTexts);
  const reduced = useReducedMotion();
  const map = useRef<HTMLDivElement>(null);
  const [arrived, setArrived] = useState<string | null>(null);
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
      setArrived(stop.name);
      onArrive?.(stop.id);
    },
  });
  useInterrupt(trip.isWalking, trip.arrive);

  // Uzun yol yana kayar: çocuğun bulunduğu durak görünür yerde başlar.
  useEffect(() => {
    const view = map.current?.closest('.tg-scroll-area__view');
    const stop = map.current?.querySelectorAll('li')[here];
    if (!view || !stop || view.scrollWidth <= view.clientWidth) return;
    const [seen, place] = [view.getBoundingClientRect(), stop.getBoundingClientRect()];
    view.scrollLeft += place.left + place.width / 2 - seen.left - seen.width / 2;
  }, [here]);

  const tall = journeyRoad(stops.length, 'tall');
  const wide = journeyRoad(stops.length, 'wide');
  const [tofyTall, tofyWide] = [tofySpot(tall, trip, steps), tofySpot(wide, trip, steps)];
  return (
    <div ref={ref} id={id} className={cx('tg-journey-map', className)} data-testid={testID}>
      <Surface tone="passport" padding="md" rounded>
        <ScrollArea label={label} orientation="horizontal">
          <div
            ref={map}
            className="tg-journey-map__road tg-scope"
            data-theme="dark"
            data-arrived={arrived !== null || undefined}
            style={{ '--_tall': `${tall.width} / ${tall.height}`, '--_wide': `${wide.width} / ${wide.height}` } as CSSProperties}
          >
            {tall.prints.map((prints, road) =>
              prints.map((print, index) => (
                <span key={`${road}-${index}`} className="tg-journey-map__print" data-walked={isWalked(trip, road, index) || undefined} style={spot(print, wide.prints[road]![index]!)} aria-hidden="true">
                  <PawGlyph flat />
                </span>
              )),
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
                  <li key={stop} className="tg-journey-map__stop" data-status={status} style={spot(tall.stops[index]!, wide.stops[index]!)}>
                    {canPress ? <Press onPress={() => onPressStop(stop)}>{face}</Press> : <div className="tg-journey-map__face">{face}</div>}
                  </li>
                );
              })}
            </ol>
            <div className="tg-journey-map__walker" style={spot(tofyTall, tofyWide)} aria-hidden="true">
              <div className="tg-journey-map__tofy" style={{ '--_tall-face': tofyTall.faces, '--_wide-face': tofyWide.faces } as CSSProperties}>
                <TofyStage motion={trip.isWalking ? 'walk' : 'breathe'} size="sm" alt="" />
              </div>
            </div>
          </div>
        </ScrollArea>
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
