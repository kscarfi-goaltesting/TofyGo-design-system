import { describe, expect, it } from 'vitest';
import {
  carouselFit,
  carouselIndexAt,
  carouselLast,
  carouselRelease,
  clampPage,
  nextPresence,
  paginationItems,
  rovingIndex,
  stepState,
} from '../src/logic/index.ts';

describe('ok tuşlarıyla gezinme', () => {
  it('tek sırada sondan başa döner', () => {
    expect(rovingIndex('ArrowRight', 3, { count: 4 })).toBe(0);
    expect(rovingIndex('ArrowUp', 0, { count: 4 })).toBe(3);
    expect(rovingIndex('ArrowRight', 3, { count: 4, loop: false })).toBe(3);
  });

  it('ızgarada satır atlar, dışarı çıkmaz', () => {
    const grid = { count: 5, columns: 2 };
    expect(rovingIndex('ArrowDown', 0, grid)).toBe(2);
    expect(rovingIndex('ArrowUp', 3, grid)).toBe(1);
    expect(rovingIndex('ArrowDown', 3, grid)).toBe(3);
    expect(rovingIndex('ArrowRight', 4, grid)).toBe(4);
  });

  it('Home ve End ilk ve son açık öğeye gider', () => {
    const options = { count: 4, isDisabled: (index: number) => index === 0 || index === 3 };
    expect(rovingIndex('Home', 2, options)).toBe(1);
    expect(rovingIndex('End', 1, options)).toBe(2);
  });

  it('kapalı öğeyi atlar; hepsi kapalıysa yerinde kalır', () => {
    expect(rovingIndex('ArrowRight', 0, { count: 3, isDisabled: (index) => index === 1 })).toBe(2);
    expect(rovingIndex('ArrowRight', 0, { count: 3, isDisabled: () => true })).toBe(0);
  });

  it('başka tuşlara karışmaz, boş öbekte bir şey yapmaz', () => {
    expect(rovingIndex('Enter', 0, { count: 3 })).toBeNull();
    expect(rovingIndex(' ', 0, { count: 3 })).toBeNull();
    expect(rovingIndex('ArrowRight', 0, { count: 0 })).toBeNull();
  });
});

describe('sayfa numaraları', () => {
  it('az sayfada hepsini gösterir', () => {
    expect(paginationItems(1, 5)).toEqual([1, 2, 3, 4, 5]);
    expect(paginationItems(1, 0)).toEqual([1]);
  });

  it('çok sayfada ilk, son ve çevresini gösterir', () => {
    expect(paginationItems(1, 12)).toEqual([1, 2, 3, 4, 5, 'gap-end', 12]);
    expect(paginationItems(6, 12)).toEqual([1, 'gap-start', 5, 6, 7, 'gap-end', 12]);
    expect(paginationItems(12, 12)).toEqual([1, 'gap-start', 8, 9, 10, 11, 12]);
  });

  it('öğe sayısı hiçbir sayfada değişmez, bulunulan sayfa hep görünür, atlanan yer en az iki sayfadır', () => {
    for (const siblings of [0, 1, 2]) {
      for (let total = siblings * 2 + 6; total < 30; total += 1) {
        for (let page = 1; page <= total; page += 1) {
          const items = paginationItems(page, total, siblings);
          expect(items).toHaveLength(siblings * 2 + 5);
          expect(items).toContain(page);
          const numbers = items.filter((item) => typeof item === 'number');
          expect(numbers).toEqual([...numbers].sort((a, b) => a - b));
          items.forEach((item, index) => {
            if (typeof item === 'number') return;
            expect((items[index + 1] as number) - (items[index - 1] as number)).toBeGreaterThan(2);
          });
        }
      }
    }
  });

  it('sınırın dışındaki sayfayı içeri çeker', () => {
    expect([clampPage(0, 12), clampPage(99, 12), clampPage(3, 0)]).toEqual([1, 12, 1]);
  });
});

describe('kaydırmalı dizi', () => {
  it('sonda boşluk bırakmaz', () => {
    expect(carouselLast(5, 3)).toBe(2);
    expect(carouselLast(2, 3)).toBe(0);
  });

  it('kesilen kartın geniş kapta en az yarısı görünür; biraz daralınca hepsi sığıyorsa hepsi açık durur', () => {
    const fit = (room: number, count = 9) => carouselFit({ room, count, item: 320, least: 240, gap: 16, peek: 40 });
    // Telefon: tek kart ve sıradakinin ucu.
    expect(fit(342)).toEqual({ card: 302, perView: 1 });
    expect(fit(600)).toEqual({ card: 320, perView: 1 });
    // İki tam kartın yanında 8 piksel kalırdı: kartlar daralır, üçüncünün yarısı görünür.
    expect(fit(680)).toEqual({ card: 259, perView: 2 });
    for (let room = 656; room <= 2000; room += 8) {
      const { card, perView } = fit(room);
      expect(room - perView * (card + 16), `${room} px`).toBeGreaterThanOrEqual(card / 2);
      expect(card).toBeLessThanOrEqual(320);
    }
    expect(fit(1216, 4)).toEqual({ card: 292, perView: 4 });
    expect(fit(1216, 5)).toEqual({ card: 320, perView: 3 });
    expect(fit(500, 2)).toEqual({ card: 242, perView: 2 });
    expect(fit(342, 1)).toEqual({ card: 320, perView: 1 });
    expect(fit(200, 1)).toEqual({ card: 200, perView: 1 });
  });

  it('en yakın öğede durur', () => {
    expect(carouselIndexAt(330, 200, 5)).toBe(2);
    expect(carouselIndexAt(-50, 200, 5)).toBe(0);
    expect(carouselIndexAt(9999, 200, 5)).toBe(4);
    expect(carouselIndexAt(100, 0, 5)).toBe(0);
  });

  it('geniş kapta kaydırma son öğe başa gelmeden biter, orada durulan yer son öğedir', () => {
    // Beş öğe, üçü görünüyor: ikinci durak 200 px'te, kaydırmanın sonu 260 px'te.
    expect(carouselIndexAt(260, 200, 5, 3, 260)).toBe(2);
    expect(carouselIndexAt(225, 200, 5, 3, 260)).toBe(1);
    expect(carouselIndexAt(200, 200, 5, 3, 260)).toBe(1);
    expect(carouselIndexAt(60, 200, 5, 3, 260)).toBe(0);
    expect(carouselIndexAt(0, 200, 2, 3, 0)).toBe(0);
  });

  it('hızlı çekiş bir öğe geçirir, daha fazlasını değil', () => {
    const options = { from: 1, step: 200, count: 5 };
    expect(carouselRelease({ ...options, offset: 240, velocity: 900 })).toBe(2);
    expect(carouselRelease({ ...options, offset: 160, velocity: -900 })).toBe(0);
    expect(carouselRelease({ ...options, offset: 240, velocity: 100 })).toBe(1);
    expect(carouselRelease({ ...options, from: 4, offset: 800, velocity: 9000 })).toBe(4);
  });
});

describe('adımlar ve katman', () => {
  it('adımın hâlini sırası belirler', () => {
    expect([0, 1, 2].map((index) => stepState(index, 1))).toEqual(['done', 'current', 'ahead']);
  });

  it('kapanan katman çıkış hareketi bitene kadar durur, yeniden açılırsa hareket kesilir', () => {
    expect(nextPresence('open', false, 180)).toBe('closing');
    expect(nextPresence('closing', false, 180)).toBe('closing');
    expect(nextPresence('closing', true, 180)).toBe('open');
    expect(nextPresence('open', false, 0)).toBe('closed');
    expect(nextPresence('closed', false, 180)).toBe('closed');
  });
});
