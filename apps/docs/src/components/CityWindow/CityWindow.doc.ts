import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Dev patinin dört parmağından dört şehrin göründüğü, dokununca içine girilen pencere.',
  when: ['Tablette ve bilgisayarda yeni bir şehre girilirken.', 'Açılış ya da şehir ekranının tek büyük görseli olarak.'],
  whenNot: [
    { text: 'Şehirler arasından seçim yapılacaksa', use: 'JourneyMap' },
    { text: 'Biten şehir gösterilecekse', use: 'Stamp' },
    { text: 'Becerilerin ilerlemesi gösterilecekse', use: 'PawProgress' },
  ],
  anatomy: {
    story: 'Default',
    width: 520,
    parts: [
      { name: 'Şehrin parmağı', selector: '.tg-city-window__toe[data-own]', text: 'İçine girilecek şehir. Günün hangi saatiyse o parmakta durur.' },
      { name: 'Öbür parmaklar', selector: '.tg-city-window__toe:not([data-own])', text: 'Soldan sağa sabah, öğle, öğleden sonra ve akşam.' },
      { name: 'Yastık', selector: '.tg-city-window__name', text: 'Düz mor. Üstünde şehrin adı yazar.' },
    ],
  },
  rules: [
    { id: 'one-window', do: 'Ekranda tek pencere var.', dont: 'İki pencere üst üste duruyor.', why: 'Pencere ekranın tek büyük görselidir. İkincisi gelince hangisine dokunulacağı belirsizleşir.' },
    { id: 'open', do: 'Zemin düz bir renk.', dont: 'Pencere bir kartın içinde.', why: 'Kart pencereyi bir resim kutusuna çevirir. Pati düz renkte kendi biçimiyle okunur.' },
    { id: 'label', do: 'Butonun adı ne olacağını söyler: "Open London".', dont: 'Altında uzun bir açıklama var.', why: 'Çocuk patiyi zaten dokunulacak yer olarak görür. Uzun yazı onu durdurur.' },
  ],
  behavior: [
    { topic: 'Dar yer', text: '480 px altında şehirler seçilmez. Düz pati kalır, dokununca Tofy geçer ve şehir açılır.' },
    { topic: 'Şehrin yeri', text: 'Verilen şehir kendi saatinin parmağında durur. Öbür parmaklarda ilk dört şehir görünür.' },
    { topic: 'Aynı şehir', text: 'Giriş hareketi bir kez oynar. İkinci dokunuşta şehir hemen açılır.' },
    { topic: 'Çizim gelene kadar', text: 'Parmakların içi açık liladır, yeri baştan ayrılır.' },
  ],
  motion: {
    story: 'Entering',
    moments: [
      { when: 'Fare gelince', what: 'Şehrin parmağı 8 px kalkar.', tokens: ['motion.lift'] },
      { when: 'Dokununca', what: 'Parmak ortaya gelir ve pencereyi kaplar. 3000 ms sürer.', tokens: ['ease.flow'] },
      { when: 'Yeniden dokununca', what: 'Beklemeden şehre girilir.', tokens: [] },
    ],
  },
  writing: {
    rules: ['Butonun adı "Open" ve şehrin adıdır.', 'Şehrin ülkesi yazılmaz.'],
    examples: [{ audience: 'child', good: 'Open London', bad: 'Tap here to begin your London adventure' }],
  },
  accessibility: {
    keyboard: [{ keys: 'Enter ya da Boşluk', does: 'Şehre girer. Hareket sürerken herhangi bir tuş onu bitirir.' }],
    says: ['Open London, button'],
    notes: ['Parmaklardaki şehirler süstür, okunmaz.', 'Hareketi azaltan çocukta şehir hemen açılır.'],
  },
  related: ['JourneyMap', 'Stamp', 'PawProgress', 'TofyStage'],
} satisfies ComponentDoc;
