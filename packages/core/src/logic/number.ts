// Sayı yardımcıları. Hiçbir şeyi içe aktarmaz: metinleri üreten araçlar da bunu okur, marka dosyaları o sırada daha üretilmemiştir.

/** Sayının sınırları ve adımı. */
export interface NumberLimits {
  min?: number | undefined;
  max?: number | undefined;
  step?: number | undefined;
}

/** Uygulamanın verdiği sayı: gelmediyse (`null`) ya da hesap bozulduysa (`NaN`) hiç verilmemiş sayılır. */
export const realNumber = (value: number | null | undefined): number | undefined => (Number.isFinite(value) ? value! : undefined);

/** Uygulamanın verdiği üst sınır ya da adım: sıfırdan büyük olmayan sınır hiç verilmemiş sayılır. */
export const realLimit = (value: number | null | undefined): number | undefined => (clampNumber(value ?? 0) > 0 ? value! : undefined);

/** Sayıyı sınırların içine çeker. Okunamayan sayı alt sınırdır, alt sınır yoksa 0: ekrana "NaN" yazılmaz. */
export function clampNumber(value: number, limits: NumberLimits = {}): number {
  const { min = Number.NEGATIVE_INFINITY, max = Number.POSITIVE_INFINITY } = limits;
  const held = Math.min(max, Math.max(min, value));
  return Number.isFinite(held) ? held : Number.isFinite(min) ? min : 0;
}

/** Değerin `min` ile `max` arasındaki yeri, 0 ile 1 arası. Aralık boşsa ya da sayı geçersizse 0. Bütün oranlar buradan gelir. */
export function ratioOf(value: number, max: number, min = 0): number {
  const ratio = (clampNumber(value, { min, max }) - min) / (max - min);
  return max > min && Number.isFinite(ratio) ? ratio : 0;
}
