import { readApi } from './api.ts';
import { components } from './components.ts';

/**
 * Renk görmeyen birinin ayırması gereken durumlar. Liste elle yazılmaz: matristeki durumlar ve prop tiplerindeki seçenekler okunur.
 * Yeni bir bileşen ya da yeni bir ton kendiliğinden denemeye girer.
 */
export interface Meaning { component: string; id: string; prop: string; values: (string | boolean)[]; args: Record<string, string | undefined>; fades: boolean; web: boolean; native: boolean }

/** Bu sözlerden biri seçenekler arasındaysa prop bir anlam taşır: `tone`, `status`, `variant`, `kind`. */
const words = ['correct', 'not-yet', 'danger'];
/** Matristeki durumun prop adı ayrıysa. */
const props: Record<string, string> = { 'read-only': 'readOnly', retrying: 'retrying', pulling: 'refreshing' };

/** Soluklaşan ya da çevresinde hale açılan durumlar: ayıran renk değil açıklıktır, gri tonda da kalır. */
const fading = ['disabled', 'readOnly', 'playing'];

/** Bilerek dışarıda kalanlar. Anlamı rengin değil başka bir şeyin taşıdığı yazılır. */
export const spared: { component: string; prop: string; why: string }[] = [
  { component: 'CharacterStage', prop: 'motion', why: 'Tofy’nin hareketinin adıdır, bir durum söylemez' },
  { component: 'Badge', prop: 'tone', why: 'Rozet hep bir kelime taşır, anlamı o söyler' },
  { component: 'Button', prop: 'variant', why: 'Ne yapacağını butonun kelimesi söyler' },
  { component: 'IconButton', prop: 'variant', why: 'Ne yapacağını ikonun biçimi söyler' },
  { component: 'Link', prop: 'tone', why: 'Silmeye götüren bağlantının ikonu zorunludur: ikonsuzu geliştirme modunda uyarır (`useDanger`). Ne olacağını yazısı söyler' },
  { component: 'Indicator', prop: 'tone', why: 'Nokta her renkte aynı şeyi söyler: burada yeni bir şey var. Neyin yeni olduğunu altındaki ikon ya da yanındaki ad gösterir; rengin anlam taşıması belgede yanlış örnektir' },
  { component: 'IconButton', prop: 'selected', why: 'Seçilince ikonu `selectedIcon` değiştirir; belgede ikonsuz seçim yanlış örnektir' },
  { component: 'Icon', prop: 'tone', why: 'Anlam ikonun biçimindedir, rengi seçen yanındaki bileşendir' },
  { component: 'EmptyState', prop: 'character', why: 'Karakterin hareketinin adıdır, bir durum söylemez' },
];

export function meanings(): Meaning[] {
  const api = readApi();
  return components.flatMap((component) => {
    const own = component.states.map((state) => props[state] ?? state);
    const { props: all } = api[component.name]!.parts[0]!;
    // Alanın durumu cümlesiyle birlikte verilir (belgedeki kural). Her durumda aynı cümle yazılır: ayıran yine ikon ve biçim olmalıdır.
    const args: Meaning['args'] = all.some(({ name }) => name === 'message') ? { message: 'Read it once more.' } : {};
    // İkonu tona göre bileşen seçiyorsa hikâyenin verdiği ikon kaldırılır.
    if (all.some(({ name, required }) => name === 'icon' && !required) && all.some(({ name }) => name === 'tone')) args.icon = undefined;
    return all.flatMap(({ name, type, values }): Meaning[] => {
      if (spared.some((row) => row.component === component.name && row.prop === name)) return [];
      const row = { component: component.name, id: component.id, prop: name, args, fades: fading.includes(name), web: component.web, native: component.native };
      // Açılıp kapanmak renk değildir: parça ya vardır ya yoktur.
      if (type === 'boolean') return own.includes(name) && name !== 'open' ? [{ ...row, values: [false, true] }] : [];
      const options = (values ?? []).map((value) => value.replaceAll("'", ''));
      const speaks = options.some((value) => words.includes(value)) || options.filter((value) => component.states.includes(value)).length > 1;
      return speaks && options.length > 1 ? [{ ...row, values: options }] : [];
    });
  });
}
