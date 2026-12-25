import { cities, dayTimes, type City, type CityName } from '@ds/art';

/** Marka bu şehri çizmiş mi? Şehir çoğu kez veriden gelir. */
export const isDrawnCity = (city: string): city is CityName => Object.hasOwn(cities, city);

/** Şehrin bilgisi. Markanın çizmediği yer ekranı düşürmez: adı kimliğinden çıkar (`new-york` → "New York"), çizimi boş kalır. */
export function cityOf(city: string): City {
  if (isDrawnCity(city)) return cities[city];
  const name = city.replace(/(^|-)(\p{L})/gu, (_, dash: string, letter: string) => (dash && ' ') + letter.toUpperCase());
  return { name, nameTr: name, country: '', countryTr: '', alt: '', altTr: '', time: dayTimes[0] ?? 'morning', ground: 'record', focusX: 0.5, map: { x: 0.5, y: 0.5 } };
}
