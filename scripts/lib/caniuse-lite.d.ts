// Paket kendi tiplerini getirmiyor. Yalnızca kullandığımız iki ad.
declare module 'caniuse-lite' {
  /** Özelliğin sıkıştırılmış kaydı, kimliğiyle. */
  export const features: Record<string, unknown>;
  /** Kaydı açar. `stats[tarayıcı][sürüm]`: "y" destekler, "a" kısmen, "n" desteklemez. */
  export function feature(packed: unknown): { stats: Record<string, Record<string, string>> };
}
