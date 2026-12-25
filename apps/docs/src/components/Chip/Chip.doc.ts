import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Bir iki kelimelik, tam yuvarlak seçenek: süzgeç, konu seçimi ya da kaldırılabilen etiket.',
  when: ['Çocuk birden çok konu seçecekse: "Animals", "Food".', 'Bir listeyi süzmek için: sınıf, beceri, düzey.', 'Seçilenleri gösterip tek tek kaldırtmak için.'],
  whenNot: [
    { text: 'Yalnızca bir seçenek seçilecekse ve seçenek beşten azsa', use: 'SegmentedControl' },
    { text: 'Yalnızca durum söylenecekse', use: 'Badge' },
    { text: 'Ekranın ana işi başlatılacaksa', use: 'Button' },
    { text: 'Bir sorunun cevabıysa', use: 'AnswerGroup' },
  ],
  anatomy: {
    story: 'WithIcon',
    parts: [
      { name: 'Zemin', selector: '.ds-chip', text: 'Tam yuvarlak. Kenarı yalnızca dokunulan çipte vardır.' },
      { name: 'İkon', selector: '.ds-chip__slot', text: 'Seçilince yerine onay işareti gelir. Çip genişlemez.' },
      { name: 'Yazı', selector: '.ds-chip__label', text: 'Bir ya da iki kelime.' },
    ],
  },
  rules: [
    { id: 'short', do: 'Konu tek kelime.', dont: 'Çipin içinde bir cümle var.', why: 'Çipler yan yana taranır. Cümle satırı tek başına kaplar, gözün ritmi bozulur.' },
    { id: 'one-line-of-chips', do: 'Seçenekler alt satıra iniyor.', dont: 'Seçenekler yana kayan bir şeritte saklı.', why: 'Çocuk ekranda görmediği seçeneği aramaz. Yana kayan şeritte son konu hiç seçilmez.' },
    { id: 'kind', do: 'Seçilen çip ve okunan çip farklı görünüyor.', dont: 'Dokunulmayan bilgi seçenek gibi duruyor.', why: 'Kenar "bana dokun" der. Dokununca hiçbir şey olmayan parça çocuğu şaşırtır.' },
  ],
  behavior: [
    { topic: 'Dar kap', text: 'Çipler alt satıra iner. Kendi kabından geniş olamaz.' },
    { topic: 'Uzun yazı', text: 'Yazı çipin içinde alt satıra iner, kesilmez. Köşe aynı kalır.' },
    { topic: 'Seçilince', text: 'Onay işareti ikonun yerine gelir. İkon yoksa yeri baştan ayrılmıştır, komşular kaymaz.' },
    { topic: 'Kaldırma', text: 'Kaldırma butonu ayrı bir butondur. Seçimi değiştirmez.' },
    { topic: 'Boylar', text: '`md` 48, `sm` 40 px yüksektir. İkisinde de dokunma alanı 48 px olur, yerini çip kendi ayırır. Aradaki 8 px’i dizinin boşluğu verir.' },
    { topic: 'Boş hâl', text: 'Yoktur: yazısız çip olmaz. Seçenek kalmadıysa sıranın yerine bir cümle yazılır.' },
    { topic: 'Hata hâli', text: 'Çipin hata hâli yoktur. Seçim eksikse nedenini grubun altındaki yazı söyler.' },
  ],
  motion: {
    moments: [
      { when: 'Basınca', what: '2 px iner ve bir ton koyulaşır, bırakınca döner.', tokens: ['motion.press-in', 'motion.press-out'] },
      { when: 'Seçilince', what: 'Zemin gelir, onay işareti oturur, ikonsuz çipte yazı yana kayar.', tokens: ['motion.state', 'motion.check'] },
    ],
  },
  writing: {
    rules: ['Bir ya da iki kelime, sonunda nokta yok.', 'Yan yana duran çipler aynı türden kelimedir: hepsi ad ya da hepsi fiil.', 'Sayı yazılacaksa sona gelir: "Reading 4".'],
    examples: [
      { audience: 'child', good: 'Animals', bad: 'Tap here to choose animals' },
      { audience: 'child', good: 'Food', bad: 'FOOD!' },
      { audience: 'adult', good: 'Class 4B', bad: 'Filter by class 4B' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Çipe gelir. Kaldırma butonu ayrı bir duraktır.' },
      { keys: 'Enter ya da Boşluk', does: 'Seçer, bırakır ya da işi başlatır.' },
    ],
    says: ['Animals, toggle button, pressed', 'Remove Class 4B, button'],
    notes: ['Seçim renkten başka onay işaretiyle de belli olur.', 'Grubun ne sorduğu üstündeki yazıda durur: "What do you like?"'],
  },
  related: ['SegmentedControl', 'Badge', 'Button', 'CheckboxGroup'],
} satisfies ComponentDoc;
