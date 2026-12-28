// Örneklerdeki zamanlar bugünden sayılır: hikâye hangi gün açılırsa açılsın aynı cümleyi kurar.
const MINUTE = 60_000;

/** `minutes` dakika önce. Dakikaya yuvarlanan ISO metni, kopyalanan kodda okunur. */
export const minutesAgo = (minutes: number): string => new Date((Math.floor(Date.now() / MINUTE) - minutes) * MINUTE).toISOString();

/** Bugünden `days` gün önce, o saatte. Eksi sayı gelecek gündür. */
export const daysAgo = (days: number, hour: number, minute: number): string => {
  const date = new Date();
  date.setDate(date.getDate() - days);
  date.setHours(hour, minute, 0, 0);
  return date.toISOString();
};
