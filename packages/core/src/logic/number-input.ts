import { useState } from 'react';
import { useControllableState } from './controllable.ts';
import type { Locale } from './locale.ts';

/** Sayının sınırları ve adımı. */
export interface NumberLimits {
  min?: number | undefined;
  max?: number | undefined;
  step?: number | undefined;
}

/**
 * Yazılan sayıyı okur. Türkçede ondalık virgül, İngilizcede nokta.
 * Binlik ayırıcıyı tanır; öbür dilin ondalık işaretini de kabul eder: "1.5" Türkçede de bir buçuktur.
 */
export function parseNumber(text: string, locale: Locale): number | null {
  const clean = text.replace(/\s/g, '').replace(/[−–]/g, '-');
  const match = /^([-+]?)([\d.,]+)$/.exec(clean);
  if (!match) return null;
  const [, sign = '', body = ''] = match;
  const [decimal, group] = locale === 'tr' ? ([',', '.'] as const) : (['.', ','] as const);
  const grouped = (part: string) => new RegExp(`^\\d{1,3}(\\${group}\\d{3})+$`).test(part);
  let plain: string;
  if (body.includes(decimal)) {
    const [whole = '', fraction = '', ...rest] = body.split(decimal);
    if (rest.length > 0 || fraction.includes(group) || (whole.includes(group) && !grouped(whole))) return null;
    plain = `${whole.split(group).join('')}.${fraction}`;
  } else if (grouped(body)) {
    plain = body.split(group).join('');
  } else {
    if (body.split(group).length > 2) return null;
    plain = body.replace(group, '.');
  }
  if (!/\d/.test(plain)) return null;
  const value = Number(sign + plain);
  return Number.isFinite(value) ? value : null;
}

/** Alanda duran yazı. Binlik ayırıcı yazılmaz; düzeltirken imleç kaymaz. */
export function formatNumberText(value: number | null, locale: Locale): string {
  if (value === null) return '';
  return locale === 'tr' ? String(value).replace('.', ',') : String(value);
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

const decimalsOf = (value: number) => {
  const [, fraction = '', exponent = '0'] = /^-?\d+(?:\.(\d+))?(?:e([-+]\d+))?$/.exec(String(value)) ?? [];
  return Math.max(0, fraction.length - Number(exponent));
};

/** Kayan nokta artığını siler: 0,1 + 0,2 = 0,3. */
export function roundLike(value: number, ...samples: number[]): number {
  return Number(value.toFixed(Math.min(12, Math.max(0, ...samples.map(decimalsOf)))));
}

/** Bir adım ileri ya da geri. Adım, alt sınırdan sayılır; arada kalan sayı en yakın adıma oturur. */
export function stepNumber(value: number | null, direction: 1 | -1, limits: NumberLimits = {}): number {
  const { min, step = 1 } = limits;
  const base = min ?? 0;
  if (value === null) return clampNumber(base, limits);
  const place = (value - base) / step;
  const near = 1e-9;
  const next = direction === 1 ? Math.floor(place + near) + 1 : Math.ceil(place - near) - 1;
  return clampNumber(roundLike(base + next * step, base, step), limits);
}

/** Elle yazılan sayıyı sınırlara çeker; adım verildiyse en yakın adıma oturtur. */
export function snapNumber(value: number, limits: NumberLimits = {}): number {
  const { min, step } = limits;
  if (step === undefined) return clampNumber(value, limits);
  const base = min ?? 0;
  return clampNumber(roundLike(base + Math.round((value - base) / step) * step, base, step), limits);
}

/** `useNumberInput` ayarları. Sınırlar olduğu gibi gelir, geçersiz olanı kanca ayıklar. */
export interface NumberInputOptions extends NumberLimits {
  value?: number | null | undefined;
  defaultValue?: number | null | undefined;
  onChange?: ((value: number | null) => void) | undefined;
  locale?: Locale | undefined;
}

/** Sayı alanı. Yazarken karışmaz; alandan çıkınca ya da Enter'da okur ve sınırlara çeker. */
export function useNumberInput(options: NumberInputOptions) {
  const { value: given, defaultValue = null, onChange, locale = 'en' } = options;
  const limits = { min: realNumber(options.min), max: realNumber(options.max), step: realLimit(options.step) };
  const { min, max } = limits;
  const [held, setValue, resetValue] = useControllableState<number | null>({ value: given, defaultValue, onChange });
  const value = realNumber(held) ?? null;
  const [draft, setDraft] = useState<string | null>(null);
  /** Yazılmakta olan sayı; okunamıyorsa son geçerli değer. */
  const typed = draft === null || draft.trim() === '' ? value : (parseNumber(draft, locale) ?? value);
  const step = (direction: 1 | -1) => {
    setDraft(null);
    setValue(stepNumber(typed, direction, limits));
  };
  return {
    ...limits,
    value,
    text: draft ?? formatNumberText(value, locale),
    canIncrease: typed === null || max === undefined || typed < max,
    canDecrease: typed === null || min === undefined || typed > min,
    write: setDraft,
    /** Yazılanı kabul eder. Sınırın dışındaki sayı çekildiyse `true`: alan bunun nedenini yazar. */
    commit: (): boolean => {
      if (draft === null) return false;
      const next = draft.trim() === '' || typed === null ? null : typed;
      setDraft(null);
      setValue(next === null ? null : snapNumber(next, limits));
      return next !== null && clampNumber(next, limits) !== next;
    },
    increase: () => step(1),
    decrease: () => step(-1),
    /** İlk sayıya döner, yarım kalan yazı silinir. */
    reset: () => {
      setDraft(null);
      resetValue();
    },
  };
}
