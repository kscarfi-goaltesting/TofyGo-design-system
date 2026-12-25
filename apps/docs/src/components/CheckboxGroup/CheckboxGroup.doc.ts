import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Aynı soruya birden çok cevap verilebilen kutular.',
  when: ['Bir soruya hiç, bir ya da birkaç cevap verilebiliyorsa.', 'Seçenek sayısı iki ile yedi arasındaysa ve hepsi birden görünsün isteniyorsa.'],
  whenNot: [
    { text: 'Yalnızca biri seçilebiliyorsa', use: 'RadioGroup' },
    { text: 'Tek bir evet ya da hayır soruluyorsa', use: 'Checkbox' },
    { text: 'Seçenekler dokunulunca listeyi süzüyorsa', use: 'Chip' },
    { text: 'Yediden çok seçenek varsa', use: 'MultiSelect' },
    { text: 'Bir sorunun şıklarıysa', use: 'AnswerGroup' },
  ],
  anatomy: {
    story: 'Default',
    parts: [
      { name: 'Soru', selector: '.ds-field__label', text: 'Grubun adıdır. Ekran okuyucu ilk kutudan önce onu söyler.' },
      { name: 'Kutu', selector: '.ds-choice-box', text: 'Seçilince onay gelir.' },
      { name: 'Seçenek', selector: '.ds-choice__label', text: 'Satırın tamamı basılır.' },
    ],
  },
  rules: [
    { id: 'ask', do: 'Grubun adı bir soru ya da istek.', dont: 'Grubun adı yok, kutular ortada duruyor.', why: 'Ekran okuyucu "Songs, checkbox" der ve durur. Kişi neyi seçtiğini bilemez.' },
    { id: 'say-how-many', do: 'Kaç tane seçileceği başta yazıyor.', dont: 'Sınır ancak yanlış yapınca söyleniyor.', why: 'Kural sonradan gelirse kişi yaptığını bozmak zorunda kalır.' },
    { id: 'short-list', audience: 'adult', do: 'Seçenekler kısa ve benzer uzunlukta.', dont: 'Bir seçenek iki soruyu birden taşıyor.', why: 'Kutular göz ucuyla taranır. Uzun satır ötekileri görünmez yapar.' },
  ],
  behavior: [
    { topic: 'Sıra', text: '`onChange` seçilenleri dokunma sırasıyla değil, listenin sırasıyla verir.' },
    { topic: 'Listede olmayan seçim', text: 'Süzülen ya da henüz gelmeyen seçenek seçili kalır. `onChange` ve form onu listeden önce verir.' },
    { topic: 'Dar kap', text: 'Yatay dizi sığarsa tek satırdır, sığmazsa hepsi alt alta iner. Bir satırda iki, altında bir seçenek kalmaz.' },
    { topic: 'Hata hâli', text: '`message` grubun altına gelir. `not-yet` ve `danger` seçimin tamamını çerçeveler, `correct` yalnızca seçilenleri yeşile boyar.' },
    { topic: 'Salt okunur', text: 'Seçim görünür ve okunur, dokunuş değiştirmez.' },
    { topic: 'Uzun metin', text: 'Seçeneğin adı alt satıra iner. Kutu ilk satırın hizasında kalır.' },
    { topic: 'Boş hâl', text: 'Hiçbir kutu seçili olmayabilir, `onChange` boş liste verir. Seçenek yoksa grup konmaz.' },
  ],
  motion: {
    moments: [
      { when: 'Kutu işaretlenince', what: 'Checkbox ile aynı: onay damga gibi oturur.', tokens: ['motion.state', 'motion.check'] },
      { when: 'Sonuç gelince', what: 'Cümle kutuların altından iner ve belirir. Düzelince geldiği yere döner.', tokens: ['motion.place', 'motion.fade'] },
    ],
  },
  writing: {
    rules: ['Grubun adı soru ya da istek cümlesidir.', 'Seçenekler aynı türden kelimelerle kurulur: hepsi ad ya da hepsi eylem.'],
    examples: [
      { audience: 'child', good: 'What do you like?', bad: 'Select preferences' },
      { audience: 'adult', good: 'Send me', bad: 'Notification types' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Sıradaki kutuya geçer.' },
      { keys: 'Boşluk', does: 'Kutuyu işaretler ya da işareti kaldırır.' },
    ],
    says: ['What do you like?, group. Songs, checkbox, checked', 'Send me, group. Pick at least one. Weekly report, checkbox, not checked'],
    notes: ['iOS grubun adını söylemez. Orada soru ayrı bir yazı olarak okunur.'],
  },
  related: ['Checkbox', 'RadioGroup', 'Chip', 'Fieldset'],
} satisfies ComponentDoc;
