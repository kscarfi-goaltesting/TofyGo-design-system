import { neighbours, scenes, type CityName, type NeighbourName, type SceneName } from '@ds/art';
import { useLocale } from '../messages/provider.tsx';
import { useCityName } from './stamp.ts';

/** Marka bu şehrin sahnesini çizmiş mi? Çizmemişse ekran düz açılır: `SceneCard` konmaz, `audio` `QuestionHeader`'a verilir. */
export const hasScene = (city: string): city is CityName & SceneName => Object.hasOwn(scenes, city);

/** Kartta çizilecekler ve okuyucunun cümlesi: "Cairo: A woman counts coins at the market." Markanın çizmediği parça listede yoktur. */
export function useSceneCard(city: CityName, speaker?: NeighbourName, alt?: string) {
  const { locale } = useLocale();
  const place = useCityName()(city);
  const who = speaker !== undefined && Object.hasOwn(neighbours, speaker) ? speaker : undefined;
  const person = who && neighbours[who];
  return {
    scene: hasScene(city) ? city : undefined,
    speaker: who,
    /** Komşunun eni bölü boyu. */
    shape: person?.aspectRatio,
    label: alt ?? (person ? `${place}: ${person[locale === 'tr' ? 'altTr' : 'alt']}` : place),
  };
}

/**
 * Kartın oyuğa giren köşesi: `0 0 1 1` içinde, çeyrek dairenin dışında kalan parça. İki kütüphane de bunu çizer.
 * Oyuğa ve kartın dışına biraz taşar: kesirli yoğunlukta aradan resim sızmaz.
 */
export const notchCorner = 'M0 0A1 1 0 0 0 1 1V1.1H-.1V0Z';
