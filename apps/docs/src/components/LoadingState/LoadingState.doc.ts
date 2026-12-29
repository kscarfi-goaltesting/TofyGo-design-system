import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Ekran gelene kadar sırayla dolan dört parmakla beklendiğini söyler.',
  when: ['Bütün ekran ya da bütün kart yoldayken.', 'Beklemenin bir saniyeyi geçebileceği yerde.'],
  whenNot: [
    { text: 'Gelecek içeriğin biçimi belliyse', use: 'Skeleton' },
    { text: 'Yalnızca bir buton ya da küçük bir parça bekliyorsa', use: 'Spinner' },
    { text: 'Ne kadarının bittiği sayılabiliyorsa', use: 'ProgressBar' },
    { text: 'Bağlantı yoksa', use: 'OfflineState' },
  ],
  anatomy: {
    story: 'Long',
    parts: [
      { name: 'Tofy', selector: '.ds-character-stage', text: 'Valiziyle durur, kıpırdamaz. Yalnızca çocuğun tam ekranında bulunur.' },
      { name: 'Dört parmak', selector: '.ds-spinner', text: 'Sırayla dolar, hepsi dolunca birlikte silinir.' },
      { name: 'Cümle', selector: '.ds-heading', text: 'Ne olduğunu bir iki kelimeyle söyler. Verilmezse "Packing…" yazar.' },
      { name: 'Yardım', selector: '.ds-loading-state__help', text: 'Sekizinci saniyede gelir. Ne yapılabileceğini yazar, altında bir buton olabilir.' },
    ],
  },
  rules: [
    { id: 'no-percent', do: 'Ne yapıldığı yazıyor.', dont: 'Yüzde yazıyor.', why: 'Yüzde çocuğa bir şey anlatmaz. Takılınca da bekleyişi uzatır.' },
    { id: 'way-out', do: 'Uzun beklemede çıkış butonu var.', dont: 'Uzun beklemede yalnızca "Please wait" yazıyor.', why: 'Sekiz saniye çocuk için uzundur. Elinde bir seçenek yoksa ekranı bozuk sanır.' },
    { id: 'still-character', do: 'Tofy valiziyle duruyor, yalnızca parmaklar kıpırdıyor.', dont: 'Beklerken Tofy de yürüyor.', why: 'Ekranda tek hareket olur. Yürüyen Tofy beklemeyi eğlenceye çevirir ve uzun gösterir.' },
  ],
  behavior: [
    { topic: 'Boş hâl', text: 'İlk bir saniye hiçbir şey çizilmez. Hızlı gelen ekran göz kırpmadan açılır.' },
    { topic: 'Hata hâli', text: 'Bekleme sekiz saniyeyi geçerse yardım cümlesi ve `action` belirir. Yerleri baştan ayrılır, parmaklar yerinden oynamaz.' },
    { topic: 'Boylar', text: '`lg` bulunduğu alanı lila yüzeyle kaplar, çocukta valizli Tofy de durur. `md` kartın içindedir ve zemini yoktur.' },
    { topic: 'Buton', text: 'Lila yüzeyde `quiet` buton kullanılır. `secondary` butonun zemini yüzeyle aynı renktir, görünmez.' },
    { topic: 'Geri', text: '"You can wait or go back" yazıyorsa ekranda gerçekten bir geri yolu olmalı: `action` ya da üstteki geri butonu.' },
    { topic: '`phase`', text: 'Yalnızca belge ve görsel test içindir: saati beklemeden o anı çizer. Ürün ekranında verilmez.' },
    { topic: 'Dar kap', text: 'Ortalı durur, cümle kalan yere sarılır. Pati küçülmez.' },
    { topic: 'Alçak pencere', text: 'Tofy cümle ile butondan kalan yere sığar. Yer azalınca küçülen odur, buton ilk ekranda kalır.' },
    { topic: 'Yatay telefon', text: 'Ekran 480 pikselden kısaysa çizim başlığın yanına geçer.' },
    { topic: 'Uzun metin', text: 'Başlık ve yardım cümlesi alt satıra iner, kesilmez.' },
  ],
  motion: {
    story: 'Default',
    moments: [
      { when: 'Birinci saniyede', what: 'Yüzey ve parmaklar birlikte belirir.', tokens: ['motion.fade'] },
      { when: 'Beklerken', what: 'Her parmak sırası gelince kalkar, basar ve dolar. Azaltılmış harekette dolu pati sabit durur.', tokens: ['motion.loading', 'delay.loading-segment'] },
      { when: 'Sekizinci saniyede', what: 'Yardım cümlesi yerinde belirir.', tokens: ['motion.fade'] },
    ],
  },
  writing: {
    rules: ['Cümle yolculuğun diliyle yazılır ve üç noktayla biter.', 'Uzun beklemede özür dilenmez, ne yapılabileceği yazılır.', '"Please wait" ve yüzde yazılmaz.'],
    examples: [
      { audience: 'child', good: 'Packing…', bad: 'Loading 42%' },
      { audience: 'adult', good: 'Making the report…', bad: 'Please wait while we process your request' },
    ],
  },
  accessibility: {
    keyboard: [{ keys: 'Tab', does: 'Yardım geldikten sonra butona gelir. Öncesinde buton atlanır.' }],
    says: ['Packing…', 'Packing… Still packing. You can wait or go back.'],
    notes: ['Bir saniyeden kısa beklemede ekran okuyucu hiç konuşmaz.', 'Parmaklar süstür, okunmaz.'],
  },
  related: ['Spinner', 'Skeleton', 'OfflineState', 'ProgressBar'],
} satisfies ComponentDoc;
