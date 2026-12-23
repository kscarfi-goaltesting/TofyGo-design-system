/** 0 (dahil) ile 1 (hariç) arası sayı üreten işlev. Testte sabit bir dizi verilir. */
export type Random = () => number;

/** `min` ile `max` arası tam sayı, ikisi de dahil. */
export function randomInt(min: number, max: number, random: Random = Math.random): number {
  return min + Math.floor(random() * (max - min + 1));
}

/** Diziyi karıştırır, aslına dokunmaz. */
export function shuffle<T>(items: readonly T[], random: Random = Math.random): T[] {
  const mixed = [...items];
  for (let i = mixed.length - 1; i > 0; i -= 1) {
    const j = randomInt(0, i, random);
    const a = mixed[i] as T;
    mixed[i] = mixed[j] as T;
    mixed[j] = a;
  }
  return mixed;
}
