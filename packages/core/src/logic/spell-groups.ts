const isGap = (char: string) => /[\s\-'’]/.test(char);

/** Uzun dizi iki yarıya ayrılır: satıra sığmayınca sonunda tek harf kalmaz, ortasından bölünür. */
export const inHalves = <T>(list: readonly T[]): T[][] => {
  const middle = list.length > 3 ? Math.ceil(list.length / 2) : list.length;
  return [list.slice(0, middle), list.slice(middle)].filter((half) => half.length > 0);
};

/**
 * Kelimenin yerleri, bölünmeden duracak parçalara ayrılmış: sığmayan kelime rastgele bir harften değil ortasından bölünür.
 * Dıştaki liste kelimeler, içteki parçalardır: "ice cream" iki kelimedir.
 * "umbrella" dar ekranda "umbr" ve "ella" olur, geniş ekranda tek satırdır. Boşluk ve tire parçaya girmez.
 */
export function spellGroups(word: string): number[][][] {
  const parts: number[][] = [[]];
  [...word].forEach((char, slot) => {
    if (isGap(char)) parts.push([]);
    else parts.at(-1)!.push(slot);
  });
  return parts.filter((part) => part.length > 0).map(inHalves);
}
