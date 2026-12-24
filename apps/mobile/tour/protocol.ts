/** Turun ortak dili. Uygulama hazır olduğunu söyler, bilgisayar görüntüyü alır ve sıradakini verir. */

export interface Stop {
  id: string;
  theme: 'light' | 'dark';
}

/** Tur başlarken: gezilecek hikâyeler ve açılamayan dosyalar. */
export interface Hello {
  stops: Stop[];
  broken: { file: string; error: string }[];
}

/** Hikâye çizildi ve oturdu. Ölçüler dp, `density` ile piksele çevrilir. */
export interface Ready extends Stop {
  errors: string[];
  density: number;
  /** Sayfanın boyu, ekranın boyu ve sayfanın ne kadar kaydığı. */
  height: number;
  screen: number;
  offset: number;
  /** Durum çubuğu ve alttaki sistem çubuğu: uzun sayfa birleştirilirken iki kez çıkmasın. */
  top: number;
  bottom: number;
}

export type Order = { go: Stop } | { scroll: number } | { done: true };

/**
 * Gezilecek duraklar: her `overview` ve örnek ekran açık ve koyu, öbürleri yalnızca açık.
 * `part`: `2/3` listeyi üçe böler, ikincisini verir. `filter`: virgülle ayrılmış parçalardan birini içeren kimlikler (`dialog--,--default`).
 */
export function planTour(ids: readonly string[], { part = '1/1', filter = '' }: { part?: string; filter?: string }): Stop[] {
  const [nth = 1, of = 1] = part.split('/').map(Number);
  const wanted = filter.split(',').filter(Boolean);
  return ids
    .filter((id) => wanted.length === 0 || wanted.some((word) => id.includes(word)))
    .flatMap((id): Stop[] => (/--overview$|^ekranlar-/.test(id) ? [{ id, theme: 'light' }, { id, theme: 'dark' }] : [{ id, theme: 'light' }]))
    .filter((_, at) => at % of === nth - 1);
}
