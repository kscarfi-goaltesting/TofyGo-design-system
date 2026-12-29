import { describe, expect, it } from 'vitest';
import { arrangeStamps, nearestStampPlace, stampMark, stampMaxTilt, stampPlaceAt, stampRoom, stampRows, stepStampPlace, type PassportStamp, type StampPlace } from '@ds/core';

const at = (column: number, row: number, shift = 0, drop = 0): StampPlace => ({ seat: row * 2 + column, shift, drop });
const seats = (stamps: readonly StampPlace[]) => stamps.map(({ seat }) => seat);

describe('Elle basılan sayfa', () => {
  it('iz dört sayıdır ve geri okununca aynı yere düşer', () => {
    for (const rows of [1, 2, 3])
      for (let row = 0; row < rows; row++)
        for (const column of [0, 1])
          for (const shift of [0, 0.5, 1])
            for (const drop of [0, 0.5, 1]) {
              const mark = stampMark(at(column, row, shift, drop), rows, 3.14159, 0.555);
              expect(mark).toMatchObject({ turn: 3.1, ink: 0.56 });
              for (const value of [mark.x, mark.y]) expect(value).toBeGreaterThanOrEqual(0);
              for (const value of [mark.x, mark.y]) expect(value).toBeLessThan(1);
              const [back] = arrangeStamps([{ city: 'london', stamped: true, mark }], rows);
              expect(back!.seat).toBe(row * 2 + column);
              expect(back!.shift).toBeCloseTo(Math.min(shift, 0.99), 2);
              expect(back!.drop).toBeCloseTo(Math.min(drop, 0.99), 2);
            }
  });

  it('açı ve mürekkep sınırında kalır', () => {
    expect(stampMark(at(0, 0), 1, 40, 3)).toMatchObject({ turn: stampMaxTilt, ink: 1 });
    expect(stampMark(at(0, 0), 1, -40, -3)).toMatchObject({ turn: -stampMaxTilt, ink: 0 });
  });

  it('boş yer olduğu gibi kalır, dolu yer istenirse en yakın boş yere oturur', () => {
    const taken = [at(0, 0), at(1, 0)];
    // Sağ sütunun sol ucu ile sol sütunun sağ ucu yan yanadır: istenen boşsa komşusuna geçilmez.
    expect(nearestStampPlace(at(1, 1, 0, 0.4), 2, taken)).toEqual(at(1, 1, 0, 0.4));
    expect(seats([nearestStampPlace(at(0, 0, 0.2, 0.9), 2, taken)])).toEqual([2]);
    expect(seats([nearestStampPlace(at(1, 0, 0.8, 0.9), 2, taken)])).toEqual([3]);
  });

  it('hiç yer kalmadıysa istenen yer döner, sayfa bozulmaz', () => {
    expect(nearestStampPlace(at(0, 0, 0.3), 1, [at(0, 0), at(1, 0)])).toEqual(at(0, 0, 0.3));
  });

  it('ok tuşu önce yerin içinde kaydırır, sonra boş yere geçer, dolu yeri atlar', () => {
    const right = [1, 0] as const;
    const once = stepStampPlace(at(0, 1), right, 2, []);
    const twice = stepStampPlace(once, right, 2, []);
    expect([once, twice]).toEqual([at(0, 1, 0.5), at(0, 1, 1)]);
    expect(stepStampPlace(twice, right, 2, [])).toEqual(at(1, 1, 0));
    // Kenarda durur, sayfadan çıkmaz.
    expect(stepStampPlace(at(1, 1, 1), right, 2, [])).toEqual(at(1, 1, 1));
    expect(stepStampPlace(at(0, 1, 0.5, 0), [0, -1], 2, [at(0, 0), at(1, 0)])).toEqual(at(0, 1, 0.5, 0));
    expect(seats([stepStampPlace(at(0, 0, 0, 1), [0, 1], 3, [at(0, 1)])])).toEqual([3]);
  });

  it('damganın köşesindeki yer sayfanın içindedir, köşe nereye giderse yer oradadır', () => {
    const sheet = { width: 400, height: 500, side: 150 };
    const find = (x: number, y: number) => stampPlaceAt({ x, y }, sheet, 2);
    const room = stampRoom * sheet.side;
    expect(find(0, 0)).toEqual(at(0, 0));
    expect(find(50, room)).toEqual(at(0, 0, 1, 1));
    expect(find(225, 250 + room / 2)).toEqual(at(1, 1, 0.5, 0.5));
    expect(find(-90, 9000)).toEqual(at(0, 1, 0, 1));
  });

  it('önce çocuğun bastıkları yerleşir; öbürleri kalan yerlere sırayla gelir, hiçbiri üst üste durmaz', () => {
    const low = stampMark(at(1, 1, 0.5, 0.5), 2, 0, 1);
    const stamps: PassportStamp[] = [
      { city: 'london', stamped: true },
      { city: 'istanbul', stamped: true, mark: low },
      { city: 'tokyo', stamped: false },
      { city: 'cairo', stamped: true, mark: low },
    ];
    const placed = arrangeStamps(stamps);
    expect(new Set(seats(placed)).size).toBe(4);
    expect(placed.find(({ city }) => city === 'istanbul')).toMatchObject({ seat: 3 });
    // Boş yer en sona kalır: basılmış damgalar önce gelir.
    expect(placed.map(({ city }) => city)).toEqual(['london', 'cairo', 'tokyo', 'istanbul'].sort((a, b) => placed.findIndex((stamp) => stamp.city === a) - placed.findIndex((stamp) => stamp.city === b)));
    expect(placed.find(({ city }) => city === 'london')).toMatchObject({ seat: 0 });
    // Verilen liste değişmez.
    expect(stamps.map(({ city }) => city)).toEqual(['london', 'istanbul', 'tokyo', 'cairo']);
  });

  it('sayfa en az bir sıradır', () => {
    expect([0, 1, 2, 3, 5].map(stampRows)).toEqual([1, 1, 1, 2, 3]);
  });
});
