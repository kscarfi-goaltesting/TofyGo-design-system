import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Başlık dışındaki her yazı: soru, metin, etiket, yardımcı cümle ve öğretilen kelime.',
  when: ['Okunacak her cümle için.', 'Öğretilen kelimeyi büyük ve kalın göstermek için: `word`.', 'Bir alanın altına kısa bilgi yazmak için: `helper`.'],
  whenNot: [
    { text: 'Ekranın ya da kartın adıysa', use: 'Heading' },
    { text: 'Dokununca bir yere götürüyorsa', use: 'Link' },
    { text: 'Ad ve değer eşleşecekse', use: 'DescriptionList' },
    { text: 'Tofy söylüyorsa', use: 'SpeechBubble' },
  ],
  anatomy: { story: 'Body', parts: [{ name: 'Yazı', selector: '.ds-text', text: 'Atkinson Hyperlegible Next. Harfleri birbirine benzemez: l, I ve 1 ayırt edilir.' }] },
  rules: [
    { id: 'soft-is-extra', do: 'Yapılacak iş koyu, ek bilgi soluk.', dont: 'Yapılacak iş soluk yazılmış.', why: 'Soluk yazı "istersen oku" der. Önemli cümle orada kaybolur.' },
    { id: 'word-stands-out', do: 'Öğretilen kelime büyük, örneği altında.', dont: 'Öğretilen kelime cümlenin içinde kaybolmuş.', why: 'Çocuk o ekranda bir kelime öğrenir. Onu aramadan bulmalı.' },
    { id: 'one-idea', do: 'Her cümlede tek iş.', dont: 'Üç iş tek cümlede.', why: 'İngilizceyi yeni öğrenen biri uzun cümlenin başını sonuna gelince unutur.' },
  ],
  behavior: [
    { topic: 'Dar kap', text: 'Yazı kabına sarılır, harfler küçülmez. Çok uzun kelime gerekirse bölünür. Öğretilen kelime (`word`) bölünmez, küçülür.' },
    { topic: 'Geniş kap', text: 'Satır okunur uzunlukta kalır, ekranın sonuna kadar gitmez.' },
    { topic: 'Büyük yazı ayarı', text: 'Telefonun ya da tarayıcının yazı boyu büyüyünce yazı da büyür, içinde durduğu kutu uzar.' },
    { topic: 'Cümlenin içi', text: 'Vurgulanan parça da `Text`tir ve boyunu cümleden alır. Web’de `as="span"` ister.' },
    { topic: 'Kesilen metin', text: '`maxLines` fazlasını üç noktayla keser. Tamamı başka bir yerde okunabilmelidir.' },
    { topic: 'Uzun metin', text: 'Alt satıra iner ve kutusu uzar. Yalnızca `maxLines` verilirse kesilir.' },
    { topic: 'Boş hâl', text: 'Yoktur: yazı yoksa bileşen de konmaz.' },
    { topic: 'Hata hâli', text: 'Yoktur: yalnızca okunur. Sonuç rengi gerekiyorsa `Alert` ya da alanın mesajı kullanılır.' },
  ],
  motion: { moments: [] },
  writing: {
    rules: ['Çocuk cümlesi en çok 8, ebeveyn 18, öğretmen 22 kelimedir.', 'Önce yapılacak iş, sonra açıklaması gelir.', 'Çocuk ekranında en çok bir ünlem bulunur.'],
    examples: [
      { audience: 'child', good: 'Listen and pick the picture.', bad: 'Listen very carefully before you choose your answer!' },
      { audience: 'adult', good: 'Bu hafta 12 kelime çalışıldı.', bad: 'Kelime ediniminde üstün performans sergilendi.' },
    ],
  },
  accessibility: {
    keyboard: [],
    says: ['Listen and pick the picture.'],
    notes: ['En küçük yazı 15 px, metin 18 px’tir.', 'Türkçe ekrandaki İngilizce kelimeye `lang="en"` verin. Yoksa okuyucu onu Türkçe gibi söyler.'],
  },
  related: ['Heading', 'Link', 'DescriptionList', 'SpeechBubble'],
} satisfies ComponentDoc;
