import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Yapılmış tek bir işin satırı: ne, ne zaman ve sonucu kelimeyle.',
  when: ['Bir çocuğun son yaptıklarını sıralarken.', 'Raporda bir sayının arkasındaki işleri gösterirken.'],
  whenNot: [
    { text: 'Satır bir çocuğu anlatıyorsa', use: 'ChildRow' },
    { text: 'Satır bir ayara ya da sayfaya gidiyorsa', use: 'ListItem' },
    { text: 'İşlerin sayısı karşılaştırılıyorsa', use: 'ReportBars' },
  ],
  anatomy: {
    story: 'Pressable',
    parts: [
      { name: 'Beceri ikonu', selector: '.ds-list-item__leading', text: 'Okuma, dinleme, konuşma ya da yazma. İsteğe bağlıdır.' },
      { name: 'Ne yapıldı', selector: '.ds-list-item__title', text: 'Beceri ve şehir: "Listening in London".' },
      { name: 'Ne zaman', selector: '.ds-list-item__description', text: 'Yakın an sözle, eski gün tarihle yazar.' },
      { name: 'Sonuç', selector: '.ds-list-item__trailing', text: 'Kelimeyle yazılır. Sığmazsa yazının altına iner.' },
    ],
  },
  rules: [
    { id: 'words-not-score', do: 'Sonuç kelimeyle yazıyor.', dont: 'Sonuç yüzde olarak yazıyor.', why: 'Yüzde bir nota benzer ve neyin bilindiğini söylemez. "8 of 10 words" ise ne yapıldığını anlatır.' },
    { id: 'what-first', do: 'Yapılan iş başlıkta.', dont: 'Saat başlıkta.', why: 'Göz listede önce kalın yazıyı okur. Ebeveyn saati değil, ne çalışıldığını arar.' },
    { id: 'skill-icon', do: 'İkon beceriyi gösteriyor.', dont: 'İkon sonucu gösteriyor.', why: 'Sonuç ikonu listeyi iyi ve kötü günlere böler. Beceri ikonu ise neyin çalışıldığını bir bakışta ayırır.' },
  ],
  behavior: [
    { topic: 'Dokunma', text: '`onPress` verilirse satırın tamamı basılır ve sonda ok görünür. Verilmezse satır yalnızca okunur.' },
    { topic: 'Zaman', text: '`time` içine `Timestamp` konur: “12 minutes ago”, “Yesterday, 18:05”, sonra ekranın diliyle tarih. Hazır yazı da verilebilir: “Week 3”.' },
    { topic: 'Uzun metin', text: 'Kesilmez, alt satıra iner. Başlık ile sonuç tek satıra sığmazsa sonuç her boyda alta geçer.' },
    { topic: 'Boy', text: '`sm` sık listelerdedir ve ikonunun zemini yoktur. Verilmezse kitle belirler.' },
    { topic: 'İkonsuz', text: 'Bir listede ya bütün satırların ikonu olur ya hiçbirinin. Karışırsa yazılar hizadan çıkar.' },
    { topic: 'Dar kap', text: 'Satır kabını doldurur. Sonuç sığmazsa yazının altına geçer, ikon ezilmez.' },
    { topic: 'Boş hâl', text: 'Sonuç verilmezse yeri kalmaz. Hiç iş yoksa listeye `EmptyState` konur.' },
    { topic: 'Hata hâli', text: 'Yarım kalan iş de kelimeyle yazılır: “Not finished”. Kırmızı ve ünlem yoktur.' },
  ],
  motion: {
    story: 'Pressable',
    moments: [{ when: 'Basınca', what: 'Satırın arkasında bir ton belirir, bırakınca yavaşça silinir. Satır yerinden oynamaz.', tokens: ['motion.press-in', 'motion.trace'] }],
  },
  writing: {
    rules: ['Ad beceri ve şehirdir, en fazla dört kelime.', 'Sonuç ne yapıldığını söyler. Yüzde, not ve yargı yazılmaz.', 'Bir listedeki sonuçlar bir iki kelimedir, hepsi sağda durur. Ayrıntı satırın açtığı yerde yazar.'],
    examples: [
      { audience: 'adult', good: '8 of 10 words', bad: '80%' },
      { audience: 'adult', good: 'Said it twice', bad: 'Poor speaking' },
    ],
  },
  accessibility: {
    keyboard: [{ keys: 'Tab', does: 'Basılan satıra gelir, yalnızca okunanı atlar.' }, { keys: 'Enter, Boşluk', does: 'Basar. Bağlantı olan satırda yalnızca Enter.' }],
    says: ['Deniz today, list, 3 items', 'Listening in London 12 minutes ago 8 of 10 words, button'],
    notes: ['İkon süstür, okunmaz. Beceri başlıkta da yazmalı.', 'Satırları `List` içine koyun ve listeye `label` verin.'],
  },
  related: ['ListItem', 'Timestamp', 'ChildRow', 'ReportCard', 'ReportBars'],
} satisfies ComponentDoc;
