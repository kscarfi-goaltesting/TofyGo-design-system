/**
 * Bileşen testleri hep aynı günde koşar: 30 Aralık 2026, öğlen. Saat akmaya devam eder, yalnızca gün sabittir.
 * Yoksa takvimde aradığı gün gerçekten gelince test düşer: o günün adına "Today" eklenir.
 */
const RealDate = Date;
const shift = new RealDate(2026, 11, 30, 12).getTime() - RealDate.now();
const now = () => RealDate.now() + shift;

globalThis.Date = new Proxy(RealDate, {
  construct: (target, args, made) => Reflect.construct(target, args.length ? args : [now()], made) as Date,
  get: (target, key, from) => (key === 'now' ? now : (Reflect.get(target, key, from) as unknown)),
});
