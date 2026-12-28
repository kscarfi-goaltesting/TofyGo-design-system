import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'İki ile beş seçenekten birini seçtiren, bütün seçenekleri yan yana gösteren tek satır.',
  when: ['Seçenek az ve kısaysa: "Easy, Medium, Hard".', 'Aynı içeriğin görünüşü değişecekse: gün, hafta, ay.', 'Seçim hemen uygulanıyorsa, ayrıca bir "Kaydet" beklemiyorsa.'],
  whenNot: [
    { text: 'Beşten çok seçenek varsa', use: 'Select' },
    { text: 'Birden çok seçim yapılacaksa', use: 'Chip' },
    { text: 'Her seçeneğin açıklaması varsa', use: 'RadioGroup' },
    { text: 'Ekranın bölümleri arasında geçilecekse', use: 'Tabs' },
  ],
  anatomy: {
    story: 'WithIcons',
    parts: [
      { name: 'Etiket', selector: '.ds-field__label', text: 'Ne seçildiğini söyler. Ekrandan belliyse gizlenebilir, okunmayı sürdürür.' },
      { name: 'Oyuk', selector: '.ds-segmented-control__track', text: 'Parçaların durduğu açık mor yatak.' },
      { name: 'Kayan zemin', selector: '.ds-segmented-control__ground', text: 'Seçilenin altına kayar. Kenarı seçimi renkten başka biçimle de gösterir.' },
      { name: 'Parça', selector: '.ds-segmented-control__text', text: 'Bir ya da iki kelime, istenirse ikonla.' },
    ],
  },
  rules: [
    { id: 'few', do: 'Üç seçenek yan yana duruyor.', dont: 'Yedi seçenek üst üste sıkışmış.', why: 'Yan yana duruşun değeri hepsini birden görmektir. Alt satıra inen seçenek ayrı bir soru gibi durur.' },
    { id: 'same-kind', do: 'Seçeneklerin hepsi düzey.', dont: 'Düzey ile ayar aynı satırda.', why: 'Biri seçilince öteki bırakılır. Farklı türden iki şey birbirini kapatmamalı.' },
    { id: 'short-words', do: 'Her parça tek kelime.', dont: 'Parçalar cümle gibi.', why: 'Uzun yazı parçayı büyütür, satırı böler. Kısa kelime tek bakışta okunur.' },
  ],
  behavior: [
    { topic: 'Dar kap', text: 'Sığmayınca önce ikonlar gider. Sonra parçalar kabın enini bölüşür, yan boşluk en çok 12 px’e iner. Yine sığmayan parça alt satıra geçer.' },
    { topic: 'Bütün genişlik', text: '`fullWidth` ile parçalar eşitlenir. Yazısı sığmayan parça kendi yazısı kadar yer alır.' },
    { topic: 'Başlangıç', text: 'Seçim hiç boş kalmaz. Değer verilmezse açık olan ilk seçenek seçilidir.' },
    { topic: 'Boylar', text: 'Beş boyun hepsi Button ile aynı yüksekliktedir. `xs` yalnızca yetişkin ekranındadır.' },
    { topic: 'Uzun metin', text: 'Yazı parçanın içinde alt satıra iner. Yan yana sığmayan parça bir alt satıra geçer.' },
    { topic: 'Boş hâl', text: 'Yoktur: her zaman bir parça seçilidir. En az iki seçenek verilir.' },
    { topic: 'Hata hâli', text: 'Yoktur: görünen her parça geçerli bir seçimdir.' },
  ],
  motion: {
    story: 'WithIcons',
    moments: [
      { when: 'Seçim değişince', what: 'Zemin eski yerinden yenisine kayar, yazı koyulaşır.', tokens: ['motion.slide'] },
      { when: 'Basınca', what: 'Parça bir ton koyulaşır.', tokens: ['motion.press-in', 'motion.trace'] },
      { when: 'Azaltılmış harekette', what: 'Zemin kaymaz, yeni yerinde belirir.', tokens: ['motion.reduced'] },
    ],
  },
  writing: {
    rules: ['Parçalar aynı türden kelimelerdir.', 'Bir ya da iki kelime, sonunda nokta yok.', 'Etiket bir addır: "Level".'],
    examples: [
      { audience: 'child', good: 'Easy', bad: 'I want an easy one' },
      { audience: 'adult', good: 'Week', bad: 'Show the last 7 days' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Seçili parçaya gelir. Bütün satır tek duraktır.' },
      { keys: 'Ok tuşları', does: 'Komşu parçayı seçer, kapalı olanı atlar.' },
    ],
    says: ['Level, radio group', 'Easy, radio button, selected, 1 of 3'],
    notes: [
      'Web’de gerçek radyo düğmeleridir, formla birlikte gönderilir.',
      'Native’de ok tuşu yoktur: okuyucu parçaları sırayla gezer, çift dokununca seçer.',
      'Kapalı parça ince yazıyla da ayrılır.',
    ],
  },
  related: ['RadioGroup', 'Select', 'Tabs', 'Chip'],
} satisfies ComponentDoc;
