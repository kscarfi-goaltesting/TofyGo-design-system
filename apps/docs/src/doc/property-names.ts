/** CSS özelliğinin belgedeki adı. Tasarımcı da okur: `background-color` yerine "Zemin". İlk uyan geçerlidir. */
const names: [RegExp, string][] = [
  [/^background/, 'Zemin'],
  [/^(?:color|-webkit-text-fill-color|caret-color)$/, 'Yazı rengi'],
  [/^(?:fill|stroke)$/, 'Çizim rengi'],
  [/radius$/, 'Köşe'],
  [/^(?:border|stroke-)/, 'Çizgi'],
  [/^outline/, 'Odak halkası'],
  [/^(?:font|line-height|letter-spacing|text-)/, 'Yazı'],
  [/^padding/, 'İç boşluk'],
  [/^(?:margin|scroll-)/, 'Dış boşluk'],
  [/gap$/, 'Ara'],
  [/(?:block-size|height)$/, 'Yükseklik'],
  [/(?:inline-size|width)$/, 'Genişlik'],
  [/^(?:transition|animation)/, 'Hareket'],
  [/^(?:transform|translate|scale|rotate)$/, 'Yer değiştirme'],
  [/^opacity$/, 'Saydamlık'],
  [/^z-index$/, 'Katman sırası'],
  [/^(?:inset|grid|flex|aspect|vertical)/, 'Yerleşim'],
  [/^scrollbar/, 'Kaydırma çubuğu'],
];
export const propertyName = (property: string): string => names.find(([kind]) => kind.test(property))?.[1] ?? property;
/** Aynı adı alanlar bir kez yazılır: `min-block-size` ve `block-size` ikisi de "Yükseklik"tir. Özelliği olmayan token kodda okunur. */
export const propertyNames = (properties: readonly string[]): string[] => (properties.length ? [...new Set(properties.map(propertyName))] : ['Kodda okunur']);
