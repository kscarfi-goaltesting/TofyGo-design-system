import { describe, expect, it } from 'vitest';
import {
  capitalize,
  compareText,
  foldText,
  formatNumber,
  formatPercent,
  joinList,
  matchesSearch,
  plural,
  searchItems,
  searchRange,
  searchRank,
  toLower,
  toUpper,
  typeaheadTarget,
  typeLetter,
} from '../src/logic/index.ts';

describe('Türkçe büyük ve küçük harf', () => {
  it('"şiir" ŞİİR olur, ŞIIR olmaz', () => {
    expect(toUpper('şiir', 'tr')).toBe('ŞİİR');
    expect(toUpper('ışık', 'tr')).toBe('IŞIK');
    expect(toLower('IŞIK', 'tr')).toBe('ışık');
    expect(toLower('İSTANBUL', 'tr')).toBe('istanbul');
  });

  it('İngilizcede i harfi I olur', () => {
    expect(toUpper('listening', 'en')).toBe('LISTENING');
  });

  it('yalnızca ilk harfi büyütür', () => {
    expect(capitalize('istanbul ve izmir', 'tr')).toBe('İstanbul ve izmir');
    expect(capitalize('in New York', 'en')).toBe('In New York');
    expect(capitalize('', 'tr')).toBe('');
  });
});

describe('liste, sayı ve yüzde', () => {
  it('adları cümle içinde sıralar', () => {
    expect(joinList(['reading', 'listening', 'writing'], 'en')).toBe('reading, listening and writing');
    expect(joinList(['okuma', 'yazma'], 'tr')).toBe('okuma ve yazma');
    expect(joinList(['PDF', 'CSV'], 'tr', 'or')).toBe('PDF ya da CSV');
    expect(joinList(['PDF'], 'en', 'or')).toBe('PDF');
    expect(joinList([], 'en')).toBe('');
  });

  it('sayıyı ve yüzdeyi dilin düzeninde yazar', () => {
    expect(formatNumber(1234.5, 'tr')).toBe('1.234,5');
    expect(formatNumber(1234.5, 'en')).toBe('1,234.5');
    expect(formatPercent(0.6, 'tr')).toBe('%60');
    expect(formatPercent(0.6, 'en')).toBe('60%');
    expect(formatPercent(7, 'en')).toBe('100%');
  });

  it('İngilizcede çoğul eki alır', () => {
    expect([0, 1, 2].map((count) => plural(count, 'day', 'days'))).toEqual(['days', 'day', 'days']);
  });

  it('adları Türk alfabesine göre dizer', () => {
    expect(['Zeynep', 'Çınar', 'İpek', 'Ceren', 'Işıl', 'Şule', 'Selin'].sort(compareText('tr'))).toEqual(['Ceren', 'Çınar', 'Işıl', 'İpek', 'Selin', 'Şule', 'Zeynep']);
  });
});

describe('Türkçe arama', () => {
  const words = ['Işık', 'İstanbul', 'İş', 'Balıkesir', 'Izgara', 'kısa iş'];

  it('"istanbul", "ISTANBUL" ve "ıstanbul" aynı sonucu bulur', () => {
    for (const query of ['istanbul', 'İstanbul', 'ISTANBUL', 'ıstanbul', ' ist ']) expect(matchesSearch('İstanbul', query), query).toBe(true);
  });

  it('"is" yazan "iş"i, "isik" yazan "ışık"ı bulur', () => {
    expect(matchesSearch('iş', 'is')).toBe(true);
    expect(matchesSearch('ışık', 'isik')).toBe(true);
    expect(matchesSearch('ışık', 'ışk')).toBe(false);
  });

  it('kelimelerin sırası aranmaz', () => {
    expect(matchesSearch('Lizbon bilet kağıdı', 'kagit lizbon')).toBe(false);
    expect(matchesSearch('Lizbon bilet kâğıdı', 'kagid lizbon')).toBe(true);
  });

  it('birebir baştan tutan önce, içinde geçen sonra gelir', () => {
    expect(searchItems(words, 'iş', (word) => word)).toEqual(['İş', 'Işık', 'İstanbul', 'kısa iş']);
    expect(searchRank('İş', 'iş')).toBe(0);
    expect(searchRank('Işık', 'iş')).toBe(1);
    expect(searchRank('kısa iş', 'iş')).toBe(2);
    expect(searchRank('Balıkesir', 'kes')).toBe(3);
    expect(searchRank('Balıkesir', 'xyz')).toBe(-1);
  });

  it('boş arama listeyi olduğu gibi verir', () => {
    expect(searchItems(words, '  ', (word) => word)).toEqual(words);
  });

  it('bulunan yer asıl yazıdaki yerdir', () => {
    const text = 'Güneşli İstanbul';
    const range = searchRange(text, 'ist');
    expect(range && text.slice(range[0], range[1])).toBe('İst');
    expect(searchRange(text, 'xyz')).toBeNull();
    expect(searchRange(text, '')).toBeNull();
    for (const word of ['İIıi', 'ŞĞÜÖÇ', 'şğüöç', 'Lizbon']) expect(foldText(word)).toHaveLength(word.length);
  });
});

describe('yazarak seçme', () => {
  const cities = ['Ankara', 'Isparta', 'İstanbul', 'İzmir', 'Londra'];

  it('birebir harfi önce, benzerini sonra seçer', () => {
    expect(typeaheadTarget(cities, 'i', -1)).toBe(2);
    expect(typeaheadTarget(cities, 'ı', -1)).toBe(1);
    expect(typeaheadTarget(cities, 'is', 0)).toBe(2);
    expect(typeaheadTarget(cities, 'isp', 0)).toBe(1);
    expect(typeaheadTarget(cities, 'x', 0)).toBe(-1);
  });

  it('aynı harfe yeniden basınca sıradakine geçer, sondan başa döner', () => {
    expect(typeaheadTarget(cities, 'i', 2)).toBe(3);
    expect(typeaheadTarget(cities, 'ii', 3)).toBe(2);
  });

  it('kapalı seçeneği atlar', () => {
    expect(typeaheadTarget(cities, 'i', -1, (index) => index === 2)).toBe(3);
    expect(typeaheadTarget([], 'i', -1)).toBe(-1);
  });

  it('bir saniye ara verince yazma baştan başlar', () => {
    const first = typeLetter({ query: '', at: Number.NEGATIVE_INFINITY }, 'i', 0);
    expect(typeLetter(first, 's', 900).query).toBe('is');
    expect(typeLetter(first, 's', 1001).query).toBe('s');
  });
});
