import { describe, expect, it } from 'vitest';
import { isWalked, journeyRoad, printsPerRoad, characterSpot, type Road } from '../src/logic/journey-path.ts';

const counts = [1, 2, 3, 4, 5, 6, 7, 8, 9, 12];
const roads = counts.flatMap((count) => (['tall', 'wide'] as const).map((shape): [string, Road] => [`${shape}, ${count} durak`, journeyRoad(count, shape)]));
/** İki markanın çizimi: birinin ayağı karenin dibine daha yakındır. Sonuncusunda karakter yoktur, yeri amblem gösterir. */
const drawings = [['ayağı yukarıda', { top: 0.152, bottom: 0.084 }], ['ayağı dipte', { top: 0.145, bottom: 0.049 }], ['karakteri yok', undefined]] as const;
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
    const rows = (count: number) => new Set(journeyRoad(count, 'wide').stops.map(({ y }) => Math.floor((y - 40) / 320))).size;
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

  it.each(roads)('%s: damgalı durakta karakter damganın ortasında durmaz', (_, road) => {
    road.stops.forEach((place, index) => {
      const spot = characterSpot(road, { at: index, to: null, step: 0, reached: road.stops.length, ratio: 0 }, printsPerRoad);
      expect(far(spot, place)).toBeGreaterThan(road.stop * 0.7);
      expect(spot.x).toBeGreaterThan(0);
      expect(spot.x).toBeLessThan(road.width);
    });
  });

  it.each(['tall', 'wide'] as const)('%s yolda karakter her çizimde aynı boydadır; ayağı durağın alt kenarına basar, adına inmez', (shape) => {
    for (const [name, trim] of drawings) {
      const road = journeyRoad(3, shape, trim);
      const { top, bottom } = trim ?? drawings[0][1];
      expect(road.character * (1 - top - bottom), name).toBeCloseTo(shape === 'tall' ? 110 : 147);
      const { y } = characterSpot(road, { at: 1, to: null, step: 0, reached: 0, ratio: 0 }, printsPerRoad);
      const here = road.stops[1]!;
      if (trim) expect(y + road.character * (0.5 - bottom), name).toBeCloseTo(here.y + road.stop / 2);
      else expect(y, name).toBe(here.y);
    }
  });

  describe.each(drawings)('damgalı durakta karakter, %s', (_, trim) => {
    /** Karakterin karesinde çizilen beden: iki yanı, üstü ve altı saydamdır. */
    const body = { side: 0.25, top: 0.5 - (trim ?? drawings[0][1]).top, bottom: 0.5 - (trim ?? drawings[0][1]).bottom };
    /** Ad durağın altında başlar; en çok durağın 1,75 katı genişler. */
    const nameWidth = 1.75;
    const [textGap, line, least] = [8, 27, 96];
    type Box = { left: number; right: number; top: number; bottom: number };
    const reach = (box: Box, { x, y }: { x: number; y: number }) => Math.hypot(Math.max(box.left - x, 0, x - box.right), Math.max(box.top - y, 0, y - box.bottom));
    const apart = (a: Box, b: Box) => a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top;
    /** Yolun ekrandaki eni: 320 px telefon, 390 px telefon, en geniş telefon haritası. Yazı %100 ve %200, ad bir ve iki satır. */
    const screens = [224, 294, 360].flatMap((width) => [1, 2].flatMap((text) => [1, 2].map((lines) => ({ width, text, lines }))));

    it.each(screens)('$width px yol, $text kat yazı, $lines satır ad: yola, damgaya ve hiçbir ada değmez', ({ width, text, lines }) => {
      for (const count of counts) {
        const road = journeyRoad(count, 'tall', trim);
        const scale = width / road.width;
        // Tam figür ekranda 96 px'in altına inmez.
        const side = Math.max(least / scale, road.character);
        const names = road.stops.map(({ x, y }): Box => {
          const top = y + road.stop / 2 + textGap / scale;
          return { left: x - (road.stop * nameWidth) / 2, right: x + (road.stop * nameWidth) / 2, top, bottom: top + (line * text * lines) / scale };
        });
        road.stops.forEach((_, index) => {
          const { x, y } = characterSpot(road, { at: index, to: null, step: 0, reached: count, ratio: 0 }, printsPerRoad);
          const character = { left: x - side * body.side, right: x + side * body.side, top: y - side * body.top, bottom: y + side * body.bottom };
          for (const print of road.prints.flat()) expect(reach(character, print)).toBeGreaterThanOrEqual(road.print / 2);
          for (const place of road.stops) expect(reach(character, place)).toBeGreaterThanOrEqual(road.stop / 2);
          for (const name of names) expect(apart(character, name)).toBe(true);
          // Harita, karakterin ayağının indiği yere kadar uzar: karakter altına taşmaz.
          expect(character.bottom).toBeLessThanOrEqual(road.floor + (side - road.character) / 2 + 1);
        });
      }
    });

    it('geniş yolda uzun ada ve yola değmez', () => {
      for (const count of counts) {
        const road = journeyRoad(count, 'wide', trim);
        const side = road.character;
        road.stops.forEach((_, index) => {
          const { x, y } = characterSpot(road, { at: index, to: null, step: 0, reached: count, ratio: 0 }, printsPerRoad);
          const character = { left: x - side * body.side, right: x + side * body.side, top: y - side * body.top, bottom: y + side * body.bottom };
          for (const print of road.prints.flat()) expect(reach(character, print)).toBeGreaterThanOrEqual(road.print / 2 - 2);
          for (const place of road.stops) expect(reach(character, place)).toBeGreaterThanOrEqual(road.stop / 2 - 8);
          expect(character.bottom).toBeLessThanOrEqual(road.floor + 1);
          expect(character.top).toBeGreaterThanOrEqual(-10);
          // "New York" iki kat yazıda 160 birimdir.
          for (const place of road.stops) expect(apart(character, { left: place.x - 80, right: place.x + 80, top: place.y + road.stop / 2 + textGap, bottom: place.y + road.stop / 2 + textGap + line * 2 })).toBe(true);
        });
      }
    });
  });

  it.each(['tall', 'wide'] as const)('%s yolda karakter attığı adıma bakar; bir yolda en çok bir kez, yol geri kıvrılınca döner', (shape) => {
    for (const count of [3, 5, 8]) {
      const road = journeyRoad(count, shape);
      for (let at = 0; at < count; at += 1) {
        for (let to = 0; to < count; to += 1) {
          if (at === to) continue;
          const roads = Math.abs(to - at);
          const steps = printsPerRoad * roads;
          const spots = Array.from({ length: steps }, (_, step) => characterSpot(road, { at, to, step, reached: count, ratio: 0 }, steps));
          spots.forEach(({ x, faces }, step) => {
            const way = x - (spots[step - 1] ?? road.stops[at]!).x;
            if (Math.abs(way) > road.print) expect(faces).toBe(Math.sign(way));
          });
          expect(spots.filter(({ faces }, step) => step > 0 && faces !== spots[step - 1]!.faces).length).toBeLessThanOrEqual(roads);
        }
      }
    }
  });
});
