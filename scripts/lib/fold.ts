/** Türkçe harfleri sadeleştirir: "Işık" → "isik". Kitabın araması, bağlantı adları ve Storybook'un araması aynı kuralla karşılaştırır. */
export const fold = (text: string) => text.toLocaleLowerCase('tr').normalize('NFD').replace(/\p{M}/gu, '').replaceAll('ı', 'i');
