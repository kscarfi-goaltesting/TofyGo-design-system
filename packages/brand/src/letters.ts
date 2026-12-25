/**
 * Eni birbirine yakın harfler. Kelimenin eni ekranda ölçülmeden, harfleri sayılarak bulunur.
 * Derleme her öbeğin en geniş harfini markanın kendi fontlarında ölçer (`letterShape`), toplam gerçek enden küçük çıkmaz.
 */
export const letterGroups = { narrow: 'ijlı.,!’\'', slim: 'frtIİ1', wide: 'mwMW' } as const;

/** Harfin öbeği. Üç dar ve geniş öbekte yoksa rakam, küçük harf ya da büyük harftir. */
export const letterGroupOf = (letter: string): 'narrow' | 'slim' | 'wide' | 'digit' | 'small' | 'capital' => {
  for (const name of ['narrow', 'slim', 'wide'] as const) if (letterGroups[name].includes(letter)) return name;
  return letter < ':' ? 'digit' : letter === letter.toLowerCase() ? 'small' : 'capital';
};
