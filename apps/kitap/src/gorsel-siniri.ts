import { components } from '../../../scripts/lib/components.ts';

/** Kitap 120 bileşendeyken bütün görsellerin sınırı 24 MB'tı. Pay aynı kalır, yeni bileşen kendi payını getirir (0018). */
const share = 200_000;

/** Çekilen görsellerin toplam sınırı, bayt. */
export const pictureLimit = share * components.length;
