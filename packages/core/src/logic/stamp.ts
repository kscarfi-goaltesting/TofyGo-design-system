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

/** Adın sığdığı yer, damganın biriminde. Harfin ortalama eni boyunun üçte ikisidir, satır yüksekliği bir ondası kadar fazlası. */
const room = { width: 272, height: 216, most: 76, letter: 0.66, line: 1.1 };

/** Markanın çizmediği yerin damgasında adı yazar. Ad, en büyük duracağı satırlara bölünür. `y` satırın taban çizgisidir. */
export function stampWords(name: string): { size: number; lines: readonly { text: string; y: number }[] } {
  const words = name.split(' ');
  let best = { size: 0, lines: [name] };
  for (let limit = Math.max(1, ...words.map((word) => word.length)); limit <= Math.max(1, name.length); limit++) {
    const lines: string[] = [];
    for (const word of words) {
      const last = lines.at(-1);
      if (last !== undefined && last.length + 1 + word.length <= limit) lines[lines.length - 1] = `${last} ${word}`;
      else lines.push(word);
    }
    const size = Math.min(room.most, room.width / (limit * room.letter), room.height / (lines.length * room.line));
    if (size > best.size) best = { size, lines };
  }
  const { size, lines } = best;
  return { size, lines: lines.map((text, index) => ({ text, y: stampBox / 2 + (index - (lines.length - 1) / 2) * size * room.line + size * 0.34 })) };
}
/** Adın çevresindeki ince çerçeve: dış biçimin aynısı, ortada ve biraz küçük. */
export const stampFrame = 'translate(28 28) scale(0.86)';

/** Eğimin üst sınırı, derece. */
export const stampMaxTilt = 9;

/** Damganın eğimi, -1 ile 1 arası; açıyı `tilt.stamp` verir. Şehrin adından gelir: aynı damga her sayfada aynı durur. */
export function stampTurn(city: CityName, tilt?: number): number {
  if (tilt !== undefined) return Math.min(stampMaxTilt, Math.max(-stampMaxTilt, tilt)) / stampMaxTilt;
  let hash = 0;
  for (const letter of city) hash = (hash * 31 + letter.charCodeAt(0)) % 13;
  const steps = 4 + Math.floor(hash / 2);
  return Math.min(stampMaxTilt, steps) * (hash % 2 ? 1 : -1) / stampMaxTilt;
}

/** Aşağı kaymanın en çoğu. */
export const stampMostDrop = 0.34;
const drops = [0, 0.26, 0.06, stampMostDrop, 0.16];
const shifts = [0.1, 0.85, 0.35, 0.7, 0, 0.55, 1];

/** Pasaport sayfasında damganın yeri: elle basılmış gibi kayar. `drop` damga boyunun, `shift` boş yerin oranı. */
export const stampSpot = (index: number): { drop: number; shift: number } => ({ drop: drops[index % drops.length]!, shift: shifts[index % shifts.length]! });
