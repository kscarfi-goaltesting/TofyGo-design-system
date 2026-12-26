import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Parçaları alt alta ya da yan yana, hep aynı boşluklarla dizer.',
  when: ['Bir ekranın ya da kartın içini dizmek için.', 'İkon ile yazıyı, iki butonu yan yana koymak için.', 'Dar kapta alt alta, geniş kapta yan yana duracak parçalar için.'],
  whenNot: [
    { text: 'Aynı genişlikte kutular satırlara bölünecekse', use: 'Grid' },
    { text: 'Liste ile ayrıntısı yan yana duracaksa', use: 'SplitView' },
    { text: 'Ekranın altındaki ana iş dizilecekse', use: 'ActionBar' },
  ],
  anatomy: { story: 'Vertical', parts: [{ name: 'Dizi', selector: '.ds-stack', text: 'Kendisi görünmez. Yalnızca yönü, boşluğu ve hizayı verir.' }] },
  rules: [
    { id: 'near-means-related', do: 'Ad ile açıklaması yakın, iki grup uzak.', dont: 'Bütün satırların arası aynı.', why: 'Boşluk neyin neye ait olduğunu söyler. Hepsi eşitse okuyan satırları kendisi eşleştirir.' },
    { id: 'wrap-buttons', do: 'Sığmayan buton alt satıra iniyor: `wrap`.', dont: 'Butonlar sıkışmış, yazıları bölünmüş.', why: 'Türkçe yazı çoğu zaman İngilizcesinden uzundur. Dar telefonda buton okunur kalmalı.' },
    { id: 'targets-apart', do: 'Butonların arası 16 px.', dont: 'Butonlar birbirine değiyor.', why: 'Küçük parmak komşu butona basar. Dokunma hedeflerinin arası en az 8 px’tir.' },
  ],
  behavior: [
    { topic: 'Dar kap', text: '`horizontalFrom` verilirse kap o genişliğe gelene kadar parçalar alt alta durur.' },
    { topic: 'Boşluklar', text: 'Yalnızca ölçekteki adlar: xs 8, sm 16, md 24, lg 32, xl 48, 2xl 64 px.' },
    { topic: 'Uzun yazı', text: 'Yan yana dizide yazı kalan yere sarılır, satırı taşırmaz.' },
    { topic: 'Yan yana', text: 'Yazı alanı, liste ve kart boş yeri alır. Yer daralınca önce onlar küçülür; butonun yazısı en son bölünür.' },
    { topic: 'Kalan yer', text: '`grow` alan parça boş yeri doldurur. İkisi birden alırsa yer eşit bölünür.' },
    { topic: 'Boş hâl', text: 'İçinde parça yoksa yer kaplamaz. Yalnızca `padding` verildiyse o boşluk kalır.' },
    { topic: 'Hata hâli', text: 'Yoktur: yalnızca dizer. Hatayı içindeki parça gösterir.' },
  ],
  motion: { moments: [] },
  writing: {
    rules: ['Kendi yazısı yoktur. Bir grubun üstüne kısa bir ad konur.'],
    examples: [
      { audience: 'child', good: 'Words for today', bad: 'Content area' },
      { audience: 'adult', good: 'Sınıfların', bad: 'Liste alanı' },
    ],
  },
  accessibility: { keyboard: [], says: ['Yalnızca içindekiler okunur'], notes: ['Okuma ve Tab sırası, parçaların yazıldığı sıradır.', 'Web’de `as="ul"` ya da `as="section"` ile anlamı da verilebilir.'] },
  related: ['Grid', 'Card', 'SplitView', 'Divider'],
} satisfies ComponentDoc;
