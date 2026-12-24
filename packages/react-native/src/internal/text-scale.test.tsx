import { Platform } from 'react-native';
import { shrinkText, textScale } from './text-scale.ts';

/** Testin sonunda eski hâline döner. */
const on = (os: string, version: number | string) => {
  jest.replaceProperty(Platform, 'OS', os as never);
  Object.defineProperty(Platform, 'Version', { configurable: true, get: () => version });
};
const shown = (fontSize: number, fontScale: number) => fontSize * textScale(fontSize, fontScale);

describe('textScale', () => {
  const version = Object.getOwnPropertyDescriptor(Platform, 'Version')!;
  afterEach(() => {
    jest.restoreAllMocks();
    Object.defineProperty(Platform, 'Version', version);
  });

  it('Android 14 ve sonrasında tablodaki kadar büyür: büyük yazı daha az', () => {
    on('android', 36);
    expect([8, 14, 18, 20, 24, 30, 100].map((size) => shown(size, 2))).toEqual([16, 26, 30, 34, 36, 38, 100].map((size) => expect.closeTo(size, 5)));
    expect([14, 20, 30].map((size) => shown(size, 1.5))).toEqual([22, 26, 30].map((size) => expect.closeTo(size, 5)));
    // İki sayının arası: 36 sp, 30 ile 100'ün arasındadır. Ölçülen de yaklaşık 43 dp'dir.
    expect(shown(36, 2)).toBeCloseTo(38 + (6 / 70) * 62, 5);
    // İki tablonun arası: 1,65 ölçek 1,5 ile 1,8'in ortasıdır.
    expect(shown(20, 1.65)).toBeCloseTo((26 + 30.8) / 2, 5);
  });

  it('tablonun dışındaki ölçekler doğrusaldır', () => {
    on('android', 34);
    for (const scale of [0.85, 1, 2.5]) expect(textScale(36, scale)).toBe(scale);
  });

  it('eski Android ve iPhone her yazıyı ayar kadar büyütür', () => {
    on('android', 33);
    expect(textScale(36, 2)).toBe(2);
    on('ios', '26.0');
    expect(textScale(36, 2)).toBe(2);
    expect(shrinkText(36, 2, 0.5)).toBe(18);
  });

  it('küçülen yazı ekranda istenen boya iner', () => {
    on('android', 36);
    for (const [size, fit] of [[36, 0.8], [36, 0.5], [20, 0.65]] as const) expect(shown(shrinkText(size, 2, fit), 2)).toBeCloseTo(shown(size, 2) * fit, 5);
  });
});
