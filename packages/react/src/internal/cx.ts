/** Sınıf adlarını birleştirir, boş olanları atar. */
export const cx = (...names: (string | false | null | undefined)[]): string => names.filter(Boolean).join(' ');
