/** Bir markanın klasöründe ne var? `virtual:ds/brands` bunların listesidir, `.storybook/brand-facts.ts` üretir. */
export interface BrandFacts {
  id: string;
  name: string;
  description: string;
  colors: { use: string; hex: string }[];
  fonts: string[];
  /** Kontroller hap biçiminde mi */
  pill: boolean;
  /** Buton köşesi: "16 px" */
  corner: string;
  emblem?: string;
  character?: { name: string; motions: number; poses: number };
  sounds: number;
  feels: number;
  music: number;
  icons: number;
  words: number;
  cities: number;
}
