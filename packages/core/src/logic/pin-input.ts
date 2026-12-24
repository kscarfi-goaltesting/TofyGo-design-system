import { useControllableState } from './controllable.ts';

/** Kodda ne bulunur? `letters`: harf ve rakam birlikte. */
export type PinKind = 'digits' | 'letters';

/** Yazılan ya da yapıştırılan koddan geçerli olanları alır: "12-34 56" altı rakamdır. Harfler büyür. */
export function pinText(raw: string, length: number, kind: PinKind = 'digits'): string {
  // Kod İngilizce harflidir; Türkçe klavyeden gelen ı ve İ de I sayılır.
  const plain = raw.replace(/[ıİ]/g, 'I').toUpperCase();
  return plain.replace(kind === 'digits' ? /\D/g : /[^A-Z0-9]/g, '').slice(0, length);
}

/** Kutulara dağıtılmış kod. Boş kutu `null`. */
export function pinCells(value: string, length: number): (string | null)[] {
  return Array.from({ length }, (_, index) => value[index] ?? null);
}

/** `usePinInput` ayarları. */
export interface PinInputOptions {
  length: number;
  value?: string | undefined;
  defaultValue?: string | undefined;
  onChange?: ((value: string) => void) | undefined;
  /** Son karakter yazılınca bir kez. */
  onComplete?: ((value: string) => void) | undefined;
  kind?: PinKind | undefined;
}

/** Kod alanı. Tek gerçek alandır, kutular yalnızca görünüştür; yapıştırma çalışır. */
export function usePinInput(options: PinInputOptions) {
  const { length, value: given, defaultValue = '', onChange, onComplete, kind = 'digits' } = options;
  const [held, setHeld, reset] = useControllableState({ value: given, defaultValue, onChange });
  const value = pinText(held, length, kind);
  return {
    value,
    cells: pinCells(value, length),
    /** Sıradaki kutu; kod dolduysa son kutu. */
    active: Math.min(value.length, length - 1),
    isComplete: value.length === length,
    reset,
    write: (raw: string) => {
      const next = pinText(raw, length, kind);
      if (next === value) return;
      setHeld(next);
      if (next.length === length) onComplete?.(next);
    },
  };
}
