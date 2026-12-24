import { describe, expect, it } from 'vitest';
import { isWalked, journeyRoad, printsPerRoad, tofySpot, type Road } from '../src/logic/journey-path.ts';

const counts = [1, 2, 3, 4, 5, 6, 7, 8, 9, 12];
const roads = counts.flatMap((count) => (['tall', 'wide'] as const).map((shape): [string, Road] => [`${shape}, ${count} durak`, journeyRoad(count, shape)]));
const far = (a: { x: number; y: number }, b: { x: number; y: number }) => Math.hypot(a.x - b.x, a.y - b.y);

describe('haritanın yolu', () => {
  it.each(roads)('%s: hepsi haritanın içinde', (_, { width, height, stop, print, stops, prints }) => {
    for (const { x, y } of stops) {
      expect(x - stop / 2).toBeGreaterThanOrEqual(0);
      expect(x + stop / 2).toBeLessThanOrEqual(width);
      expect(y - stop / 2).toBeGreaterThanOrEqual(0);
      expect(y + stop / 2).toBeLessThanOrEqual(height);
    }
    for (const { x, y } of prints.flat()) {
      expect(x - print / 2).toBeGreaterThanOrEqual(0);
      expect(x + print / 2).toBeLessThanOrEqual(width);
      expect(y - print / 2).toBeGreaterThanOrEqual(0);
      expect(y + print / 2).toBeLessThanOrEqual(height);
    }
  });

  it.each(roads)('%s: iz damgaya ve öbür ize basmaz', (_, { stop, print, stops, prints }) => {
    const all = prints.flat();
    for (const spot of all) for (const place of stops) expect(far(spot, place)).toBeGreaterThan((stop + print) / 2);
    all.forEach((spot, index) => all.slice(index + 1).forEach((other) => expect(far(spot, other)).toBeGreaterThan(print * 0.7)));
  });

  it('geniş yolda sıralar dengeli dolar ve yol dışarıdan döner', () => {
    const rows = (count: number) => new Set(journeyRoad(count, 'wide').stops.map(({ y }) => Math.floor(y / 320))).size;
    expect(counts.map(rows)).toEqual([1, 1, 1, 1, 2, 2, 2, 2, 3, 3]);
    const { prints } = journeyRoad(8, 'wide');
    // Alt sıraya dönen yol daha uzundur, izi iki katıdır.
    expect(prints.map((road) => road.length / printsPerRoad)).toEqual([1, 1, 1, 2, 1, 1, 1]);
  });

  it('yürünen izler, yolun uzunluğu ne olursa olsun aynı anda dolar', () => {
    const trip = { at: 3, to: 4, step: 2, reached: 3, ratio: 0.5 };
    const full = (count: number) => Array.from({ length: count }, (_, index) => isWalked(trip, 3, index, count)).filter(Boolean).length / count;
    expect([full(6), full(12)]).toEqual([0.5, 0.5]);
  });

  it.each(roads)('%s: damgalı durakta Tofy damganın ortasında durmaz', (_, road) => {
    road.stops.forEach((place, index) => {
      const spot = tofySpot(road, { at: index, to: null, step: 0, reached: road.stops.length, ratio: 0 }, printsPerRoad);
      expect(far(spot, place)).toBeGreaterThan(road.stop * 0.7);
      expect(spot.x).toBeGreaterThan(0);
      expect(spot.x).toBeLessThan(road.width);
    });
  });
});
