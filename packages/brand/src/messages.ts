/** Bir cümle ya da sayıya göre değişen iki cümle. `{0}` ilk değerin yeridir. */
export type BrandText = string | { readonly one: string; readonly other: string };

/** Markanın bir öbekteki kendi cümleleri: dil → anahtar. Yalnızca hazır metinden ayrılanlar yazılıdır. */
export type BrandTexts = { readonly en?: Readonly<Record<string, BrandText>>; readonly tr?: Readonly<Record<string, BrandText>> } | undefined;

// Öbek başına ayrı ad: `import * as own` ile alan bileşen yalnızca kendi öbeğini uygulamaya koyar.
export * from '../generated/messages.js';
