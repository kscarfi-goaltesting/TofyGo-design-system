import type { CityName } from '@ds/art';
import { useLocale } from '../messages/provider.tsx';
import { cityOf } from './city.ts';

/** Şehrin ekranda ve okunuşta kullanılan adı. */
export function useCityName(): (city: CityName) => string {
  const { locale } = useLocale();
  return (city) => cityOf(city)[locale === 'tr' ? 'nameTr' : 'name'];
}

/** Damganın dış biçimi markadan gelir, `0 0 400 400` içinde. */
export { stampOutline } from '@ds/art';
export const stampBox = 400;

/** Eğimin üst sınırı, derece. */
const maxTilt = 9;

/** Damganın eğimi, -1 ile 1 arası; açıyı `tilt.stamp` verir. Şehrin adından gelir: aynı damga her sayfada aynı durur. */
export function stampTurn(city: CityName, tilt?: number): number {
  if (tilt !== undefined) return Math.min(maxTilt, Math.max(-maxTilt, tilt)) / maxTilt;
  let hash = 0;
  for (const letter of city) hash = (hash * 31 + letter.charCodeAt(0)) % 13;
  const steps = 4 + Math.floor(hash / 2);
  return Math.min(maxTilt, steps) * (hash % 2 ? 1 : -1) / maxTilt;
}

const drops = [0, 0.26, 0.06, 0.34, 0.16];
const shifts = [0.1, 0.85, 0.35, 0.7, 0, 0.55, 1];

/** Pasaport sayfasında damganın yeri: elle basılmış gibi kayar. `drop` damga boyunun, `shift` boş yerin oranı. */
export const stampSpot = (index: number): { drop: number; shift: number } => ({ drop: drops[index % drops.length]!, shift: shifts[index % shifts.length]! });
