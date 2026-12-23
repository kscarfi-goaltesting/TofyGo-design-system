/** Ok tuşuyla gezilen öbeğin düzeni. */
export interface RovingOptions {
  count: number;
  /** Izgaradaki sütun sayısı. Tek sıra için verilmez. */
  columns?: number | undefined;
  /** Sondan başa dönülsün mü? Izgarada dönülmez. */
  loop?: boolean | undefined;
  isDisabled?: ((index: number) => boolean) | undefined;
}

/**
 * Tuşun odağı götüreceği sıra; tuş bizi ilgilendirmiyorsa `null`.
 * Ok tuşu yalnızca odağı taşır, seçmez: cevap Boşluk ya da Enter'dır.
 */
export function rovingIndex(key: string, index: number, options: RovingOptions): number | null {
  const { count, columns = 1, loop = true, isDisabled = () => false } = options;
  if (count <= 0) return null;
  const grid = columns > 1 && columns < count;
  const seek = (from: number, by: number, wrap: boolean): number => {
    let at = from;
    for (let tried = 0; tried < count; tried += 1) {
      at += by;
      if (at < 0 || at >= count) {
        if (!wrap) return index;
        at = (at + count) % count;
      }
      if (!isDisabled(at)) return at;
    }
    return index;
  };
  switch (key) {
    case 'Home':
      return seek(-1, 1, false);
    case 'End':
      return seek(count, -1, false);
    case 'ArrowRight':
      return seek(index, 1, loop && !grid);
    case 'ArrowLeft':
      return seek(index, -1, loop && !grid);
    case 'ArrowDown':
      return seek(index, grid ? columns : 1, loop && !grid);
    case 'ArrowUp':
      return seek(index, grid ? -columns : -1, loop && !grid);
    default:
      return null;
  }
}
