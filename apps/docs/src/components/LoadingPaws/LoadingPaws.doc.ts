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
      { name: 'Dört parmak', selector: '.tg-spinner', text: 'Sırayla dolar, hepsi dolunca birlikte silinir.' },
      { name: 'Cümle', selector: '.tg-heading', text: 'Ne olduğunu bir iki kelimeyle söyler. Verilmezse "Packing…" yazar.' },
      { name: 'Yardım', selector: '.tg-loading-paws__help', text: 'Sekizinci saniyede gelir. Ne yapılabileceğini yazar, altında bir buton olabilir.' },
    ],
  },
  rules: [
    { id: 'no-percent', do: 'Ne yapıldığı yazıyor.', dont: 'Yüzde yazıyor.', why: 'Yüzde çocuğa bir şey anlatmaz. Takılınca da bekleyişi uzatır.' },
    { id: 'way-out', do: 'Uzun beklemede çıkış butonu var.', dont: 'Uzun beklemede yalnızca "Please wait" yazıyor.', why: 'Sekiz saniye çocuk için uzundur. Elinde bir seçenek yoksa ekranı bozuk sanır.' },
    { id: 'no-tofy', do: 'Yalnızca parmaklar kıpırdıyor.', dont: 'Beklerken Tofy de oynuyor.', why: 'Tofy yolculukta karşılaşılan arkadaştır. Her beklemede çıkarsa sevimliliği kalmaz, ekran da geç açılır.' },
  ],
  behavior: [
    { topic: 'İlk saniye', text: 'Hiçbir şey çizilmez. Hızlı gelen ekran göz kırpmadan açılır.' },
    { topic: 'Sekizinci saniye', text: 'Yardım cümlesi ve `action` belirir. Yerleri baştan ayrılır, parmaklar yerinden oynamaz.' },
    { topic: 'Boylar', text: '`lg` bulunduğu alanı lila yüzeyle kaplar. `md` kartın içinde durur ve zemini yoktur.' },
    { topic: 'Buton', text: 'Lila yüzeyde `quiet` buton kullanılır. `secondary` butonun zemini yüzeyle aynı renktir, görünmez.' },
    { topic: 'Geri', text: '"You can wait or go back" yazıyorsa ekranda gerçekten bir geri yolu olmalı: `action` ya da üstteki geri butonu.' },
    { topic: '`phase`', text: 'Yalnızca belge ve görsel test içindir: saati beklemeden o anı çizer. Ürün ekranında verilmez.' },
  ],
  motion: {
    story: 'Default',
    moments: [
      { when: 'Birinci saniyede', what: 'Yüzey ve parmaklar birlikte belirir.', tokens: ['motion.fade'] },
      { when: 'Beklerken', what: 'Her parmak sırası gelince kalkar, basar ve dolar. Azaltılmış harekette dolu pati sabit durur.', tokens: ['motion.loading', 'delay.loading-toe'] },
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
