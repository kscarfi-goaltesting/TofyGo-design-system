const isGap = (char: string) => /[\s\-'’]/.test(char);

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
  return parts.filter((part) => part.length > 0).map((part) => (part.length > 3 ? [part.slice(0, Math.ceil(part.length / 2)), part.slice(Math.ceil(part.length / 2))] : [part]));
}
