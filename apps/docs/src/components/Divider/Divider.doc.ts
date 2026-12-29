import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Aynı kutudaki iki grubu ince bir çizgiyle ayırır.',
  when: ['Bir kartın içinde konusu değişen iki grubu ayırmak için.', 'Yan yana duran iki kısa bilgiyi ayırmak için.'],
  whenNot: [
    { text: 'Boşluk iki parçayı zaten ayırıyorsa', use: 'Stack' },
    { text: 'Parçalar birbirinden bağımsızsa', use: 'Card' },
    { text: 'Yeni bir bölüm başlıyorsa', use: 'Heading' },
  ],
  anatomy: { parts: [{ name: 'Çizgi', selector: '.ds-divider', text: '2 px kalındır, uçları yuvarlaktır. Rengi zemine yakındır, yazıyla yarışmaz.' }] },
  rules: [
    { id: 'between-groups', do: 'Çizgi iki grubun arasında, bir kez.', dont: 'Çizgi her satırın arasında.', why: 'Çizgi çoğalınca hiçbiri bir şey ayırmaz. Kart tabloya benzer ve göz nereden başlayacağını bulamaz.' },
    { id: 'space-between-cards', do: 'Kartların arasında yalnızca boşluk var.', dont: 'İki kartın arasına çizgi konmuş.', why: 'Kartın zemini zaten ayırır. Araya giren çizgi üçüncü bir parça gibi durur.' },
    { id: 'heading-tells', do: 'Yeni bölümü başlık söylüyor.', dont: 'Yeni bölümü yalnızca çizgi gösteriyor.', why: 'Ekran okuyucu çizgiyi atlar. Başlık yoksa bölümün değiştiği duyulmaz.' },
    { id: 'line-not-sign', do: 'İki bilginin arasında dikey çizgi var.', dont: 'Araya klavyeden çubuk işareti yazılmış.', why: 'Ekran okuyucu işareti "dikey çubuk" diye okur. İşaret yazıyla birlikte alt satıra da kayar.' },
  ],
  behavior: [
    { topic: 'Dar kap', text: 'Yatay çizgi kabın genişliği kadardır, taşmaz. Dikey çizginin iki yanına kısa değer konur: dizi alt satıra inmez.' },
    { topic: 'Uzun metin', text: 'Dikey çizgi dizinin yüksekliğini alır. Yazı iki satıra inince birlikte uzar.' },
    { topic: 'Yönü değişen dizi', text: '`Stack` geniş kapta yan yana geçse de çizgi dönmez. Böyle bir dizide yalnızca boşluk kullanın.' },
    { topic: 'Koyu yüzey', text: 'Rengi durduğu yüzeyin temasına uyar, ayrıca renk verilmez.' },
    { topic: 'Boş hâl', text: 'Yoktur: çizginin bir yanında içerik yoksa çizgi de konmaz.' },
    { topic: 'Hata hâli', text: 'Yoktur: yalnızca ayırır, bir durum anlatmaz.' },
  ],
  motion: { moments: [] },
  writing: {
    rules: ['Çizginin yazısı yoktur. Ortasına "or" gibi bir kelime konmaz.', 'Altındaki grubun adını başlık söyler.'],
    examples: [
      { audience: 'child', good: 'Words for today', bad: 'More' },
      { audience: 'adult', good: 'Class reports', bad: 'Other' },
    ],
  },
  accessibility: {
    keyboard: [],
    says: ['City, Istanbul, Pages, 12'],
    notes: ['Çizgi için hiçbir şey söylenmez, yukarıdaki cümlede de yoktur. Klavyeyle üstüne gelinmez.'],
  },
  related: ['Stack', 'Card', 'Surface', 'Heading'],
} satisfies ComponentDoc;
