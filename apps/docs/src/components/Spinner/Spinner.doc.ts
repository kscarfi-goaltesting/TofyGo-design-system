import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Bir şey beklenirken pati izinin dört parmağını sırayla doldurur.',
  when: ['Bir parça bir saniyeden uzun sürede gelecekse.', 'Bir kartın ya da listenin içi beklenirken.', 'Ne kadar süreceği bilinmiyorsa.'],
  whenNot: [
    { text: 'Bütün ekran beklenecekse', use: 'LoadingState' },
    { text: 'Gelecek içeriğin yeri belliyse', use: 'Skeleton' },
    { text: 'Ne kadarının bittiği biliniyorsa', use: 'ProgressBar' },
    { text: 'Bir butonun işi sürüyorsa', use: 'Button' },
  ],
  anatomy: { story: 'Default', parts: [{ name: 'Pati izi', selector: '.ds-spinner', text: 'Dört parmak sırayla dolar, yastık boş kalır.' }] },
  rules: [
    { id: 'say-what', do: 'Altında ne beklendiği yazıyor.', dont: 'Yalnızca gösterge var.', why: 'Yazısız bekleme uzun gelir. Çocuk ekranın durduğunu sanır.' },
    { id: 'one-at-a-time', do: 'Ekranda tek gösterge.', dont: 'Her kartta ayrı gösterge.', why: 'Aynı anda kıpırdayan üç şey dikkat dağıtır ve hiçbiri bir şey anlatmaz.' },
    { id: 'no-percent', do: 'Parmaklar doluyor, sayı yok.', dont: 'Yanında yüzde yazıyor.', why: 'Süre bilinmiyorsa yüzde uydurmadır. Biliniyorsa çubuk kullanılır.' },
  ],
  behavior: [
    { topic: 'İlk saniye', text: 'Hiçbir şey görünmez. Kısa bekleme göz kırpması gibi durmasın diye.' },
    { topic: 'Renk', text: 'Butonun içinde yazının rengini alır, boş parmaklar aynı rengin soluğudur.' },
    { topic: 'Boylar', text: '24, 48 ve 96 px. En küçüğü buton ve satır içindir.' },
    { topic: 'Dar kap', text: 'Boyu değişmez, dar kapta ezilmez.' },
    { topic: 'Uzun metin', text: 'Yoktur: sözü görünmez, ekran okuyucu söyler. Görünen bir cümle için `LoadingState` kullanılır.' },
    { topic: 'Boş hâl', text: 'Yoktur: beklenen bir şey yoksa konmaz.' },
    { topic: 'Hata hâli', text: 'Kendisi durmaz: iş yarıda kalınca uygulama onu kaldırır. Yerine `Alert` ya da `OfflineState` gelir.' },
  ],
  motion: {
    story: 'Default',
    moments: [
      { when: 'Beklerken', what: 'Parmaklar yarım saniye arayla kalkar, basar ve dolar. Dördü dolunca birlikte boşalır.', tokens: ['motion.loading', 'delay.loading-segment'] },
      { when: 'Belirirken', what: '150 ms’de görünür.', tokens: ['motion.fade'] },
      { when: 'Azaltılmış harekette', what: 'Dolu pati durur, yanındaki yazı beklendiğini söyler.', tokens: ['motion.reduced'] },
    ],
  },
  writing: {
    rules: ['`label` ne beklendiğini söyler.', 'Yanında aynı yazı varsa boş `label` verilir, iki kez okunmaz.'],
    examples: [
      { audience: 'child', good: 'Packing…', bad: 'Please wait, content is loading' },
      { audience: 'adult', good: 'Rapor hazırlanıyor', bad: 'Yükleniyor %40' },
    ],
  },
  accessibility: { keyboard: [], says: ['Loading', 'Packing…'], notes: ['Yazı, gösterge göründüğünde bir kez duyurulur.', 'Saniyede üçten az parlaklık değişimi vardır.'] },
  related: ['LoadingState', 'Skeleton', 'ProgressBar', 'Button'],
} satisfies ComponentDoc;
