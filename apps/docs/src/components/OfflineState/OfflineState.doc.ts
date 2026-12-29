import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Bağlantı olmadığını ya da sayfanın açılmadığını kimseyi suçlamadan söyler ve yeniden denetir.',
  when: ['Ekranın içeriği internetten gelecekken bağlantı yoksa.', 'Kartın içeriği gelmediyse ama ekranın kalanı çalışıyorsa.', 'Bağlantı varken çocuğun sayfası açılmadıysa, `reason="not-loaded"` ile.'],
  whenNot: [
    { text: 'Ekran çalışıyor, yalnızca bağlantı zayıfsa', use: 'Banner' },
    { text: 'Yetişkin ekranında kayıtlar bağlantı varken gelmediyse', use: 'Alert' },
    { text: 'İçerik henüz hiç yoksa', use: 'EmptyState' },
    { text: 'Cevap hâlâ bekleniyorsa', use: 'LoadingState' },
  ],
  anatomy: {
    story: 'Default',
    parts: [
      { name: 'Tofy', selector: '.ds-character-stage', text: 'Haritasına bakar, kıpırdamaz. Kartta ve yetişkin ekranında yerine bir ikon durur.' },
      { name: 'Cümle', selector: '.ds-state-screen__text', text: 'Ne olduğu ve bağlantısız neyin hâlâ durduğu.' },
      { name: 'Buton', selector: '.ds-button', text: '"Try again". Denerken bekler ve ne yaptığını yazar.' },
    ],
  },
  rules: [
    { id: 'no-blame', do: '"No internet right now." yazıyor.', dont: '"Connection error 503" yazıyor.', why: 'Kod çocuğa bir şey anlatmaz, bir şeyi bozduğunu düşündürür. "Right now" bunun geçeceğini söyler.' },
    { id: 'what-stays', do: 'Damgaların durduğu yazıyor.', dont: 'Neyin kaybolabileceği yazıyor.', why: 'Çocuğun ilk korkusu yaptığının silinmesidir. Cümle bu korkuyu giderir, büyütmez.' },
    { id: 'one-button', do: 'Denerken aynı buton bekliyor.', dont: 'Denerken buton kapanıyor, yanına dönen bir gösterge geliyor.', why: 'Bastığı yer cevap verirse çocuk ikinci kez basmaz. Odak da kaybolmaz.' },
  ],
  behavior: [
    { topic: 'Boylar', text: '`md` kartın içindir. `full` ekranın yerine geçer ve kendi zeminini getirir. Ekranın alt menüsü varsa `SafeAreaScreen` içine konur, menü yerinde kalır.' },
    { topic: 'Açılmayan sayfa', text: '`reason="not-loaded"` bağlantı varken gelmeyen sayfadır. "This page did not open." yazar, çocuğa damgalarının durduğunu söyler. Tam ekranda pasaportun kâğıdında boş bir bank durur, Tofy görünmez.' },
    { topic: 'Kendi başlığı', text: 'Gelmeyenin adı belliyse `title` onu söyler: "This game did not open." `icon` da o işi gösterir.' },
    { topic: 'Denerken', text: '`retrying` verilince buton bekler, ikinci dokunuş sayılmaz. Ekranda başka hiçbir şey yerinden oynamaz.' },
    { topic: 'Bağlantı gelince', text: 'Ekranı uygulama değiştirir. Çocuğun butona basmasını beklemeden içerik açılmalı.' },
    { topic: 'Kitle', text: 'Bağlantısız çocukta sıcak sarı bir yüzey ve haritalı Tofy vardır. Yetişkinde uygulamanın sakin zemininde bir ikon durur.' },
    { topic: 'Çizim', text: 'Web’de sayfa yüklenince, bağlantı varken iner. İnmeden bağlantı kesildiyse yerinde bir ikon durur. Çizimi olmayan markada da öyledir.' },
    { topic: 'Dar kap', text: 'Kabı doldurur. `full` boyda buton altta, başparmağın yanındadır.' },
    { topic: 'Yatay telefon', text: '`full` boyda ekran 480 pikselden kısaysa çizim cümlenin yanına geçer. Buton ilk ekranda kalır.' },
    { topic: 'Uzun metin', text: 'Başlık ve açıklama alt satıra iner, alan içeriğiyle uzar.' },
    { topic: 'Boş hâl', text: 'Yoktur: içerik geldiyse bileşen çizilmez. Başlık verilmezse hazır cümlesi yazar.' },
    { topic: 'Hata hâli', text: 'Bileşenin işi budur. Yeniden denemek yine olmazsa aynı ekran sessizce kalır.' },
  ],
  motion: {
    story: 'Returning',
    moments: [
      { when: 'Bağlantı kesilince', what: 'Çizim ve yazı alttan tek parça gelir. Tofy pozunda durur.', tokens: ['motion.open', 'motion.fade'] },
      { when: 'Yeniden denenirken', what: 'Yalnızca buton bekler; ekran yerinden oynamaz.', tokens: [] },
      { when: 'Bağlantı dönünce', what: 'Web’de içerik, hâlin yerinde belirir. Native’de bu geçişi ScreenTransition yapar.', tokens: ['motion.fade'] },
    ],
  },
  writing: {
    rules: ['Suçlu, özür ve teknik kelime yok: "server", "error", "timeout" yazılmaz.', '`description` bağlantı olmadan ne yapılabileceğini ya da neyin durduğunu söyler.'],
    examples: [
      { audience: 'child', good: 'No internet right now.', bad: 'Oops! Something went wrong.' },
      { audience: 'child', good: 'Your stamps are still here.', bad: 'You may lose your progress.' },
      { audience: 'adult', good: 'The last report is still here.', bad: 'Network request failed (503)' },
    ],
  },
  accessibility: {
    keyboard: [{ keys: 'Tab', does: 'Butona gelir. Denerken de odak butonda kalır.' }, { keys: 'Enter, Boşluk', does: 'Yeniden dener.' }],
    says: ['No internet right now.', 'This page did not open.', 'Try again, button', 'Looking…'],
    notes: ['Ekran belirince cümle kendiliğinden söylenir.', 'Deneme sonuç vermezse ekran değişmez; cümle bu yüzden yeniden söylenir.', 'Bağlantı dönünce odağı gelen içeriğin başlığına ScreenTransition götürür. Kullanmıyorsanız uygulama taşır.'],
  },
  related: ['EmptyState', 'LoadingState', 'Banner', 'Toast'],
} satisfies ComponentDoc;
