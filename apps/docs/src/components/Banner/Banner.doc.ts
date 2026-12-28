import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Ekranın en üstünde, kenardan kenara durur ve bütün ekranı ilgilendiren bir haberi verir.',
  when: ['Durum ekrandaki her şeyi etkiliyorsa: internet yok, yeni sürüm hazır, site bakımda.', 'Haber kişi onu kapatana ya da durum düzelene kadar kalacaksa.'],
  whenNot: [
    { text: 'Sayfanın tek bir bölümüyle ilgiliyse', use: 'Alert' },
    { text: 'Biten bir işi söyleyip gidecekse', use: 'Toast' },
    { text: 'Devam etmeden önce karar gerekiyorsa', use: 'Dialog' },
    { text: 'Satış, indirim ya da abonelik duyurusuysa. Bunun için bileşen yoktur, çocuk ekranında satış yapılmaz' },
  ],
  anatomy: {
    story: 'WithAction',
    parts: [
      { name: 'Şerit', selector: '.ds-banner__panel', text: 'Kenardan kenara tek renk zemin. Köşesi yoktur, sayfadan renk farkıyla ayrılır.' },
      { name: 'İkon yastığı', selector: '.ds-notice__icon', text: 'Tonu yalnızca bu küçük daire taşır.' },
      { name: 'Başlık', selector: '.ds-notice__title', text: 'Ne olduğunu tek cümleyle söyler.' },
      { name: 'Açıklama', selector: '.ds-notice__description', text: 'Neyin hâlâ çalıştığını ya da ne yapılacağını söyler.' },
      { name: 'Eylem', selector: '.ds-notice__action', text: 'İsteğe bağlı tek iş, sessiz ve küçük buton.' },
      { name: 'Kapatma', selector: '.ds-icon-button', text: '`onClose` verilince çıkar. Verilmezse şerit durum düzelene kadar kalır.' },
    ],
  },
  rules: [
    { id: 'what-works', do: 'Neyin hâlâ çalıştığını söylüyor.', dont: 'Yalnızca bağlantının koptuğunu söylüyor.', why: 'Çocuk "internet yok" cümlesini "oyun bitti" diye anlar. Ne yapabileceğini duyunca devam eder.' },
    { id: 'no-selling', do: 'Kişinin şu an işine yarayan bir haber.', dont: 'Abonelik duyurusu.', why: 'Şerit bir kez satış için kullanılırsa insanlar onu okumadan kapatmayı öğrenir. Gerçek haber de okunmaz olur.' },
    { id: 'one-at-a-time', do: 'Üstte tek şerit, en önemli haber.', dont: 'Üst üste iki şerit.', why: 'Telefonda iki şerit ekranın üçte birini kaplar. Çocuğun yapacağı iş aşağıda kalır.' },
  ],
  behavior: [
    { topic: 'Yeri', text: '`SafeAreaScreen` içinde `banner` alanına verilir. Saatin altından başlar, kaydırınca sayfayla birlikte gider.' },
    { topic: 'Kapanma', text: 'Butona basılınca sayfa hemen yukarı gelir, şerit onun üstünden kayıp çekilir. Hareket bitince `onClose` çağrılır.' },
    { topic: 'Yeniden gösterme', text: 'Uygulama `onClose` gelince şeridi kaldırır, gerekirse sonra yeniden çizer. Şerit kendi kendine geri gelmez.' },
    { topic: 'Dar kap', text: 'Eylem yazının altına iner, kapatma butonu sağ üstte kalır.' },
    { topic: 'Geniş kap', text: 'Zemin kenardan kenara uzar. İçindeki satır 1280 px\'i geçmez.' },
    { topic: 'Uzun metin', text: 'Yazı alt satıra iner, kesilmez.' },
    { topic: 'Boş hâl', text: 'Yoktur: haber yoksa şerit çizilmez ve sayfa en üstten başlar.' },
    { topic: 'Hata hâli', text: 'Bütün ekranı ilgilendiren sorunu çocuk ekranında `not-yet`, yetişkin ekranında `danger` tonuyla söyler. Tek alanın hatası şeritte yazılmaz.' },
  ],
  motion: {
    story: 'OnPage',
    moments: [
      { when: 'Geliş', what: 'Hareketsiz belirir. Sayfanın üstünde zıplayan bir şey okumayı böler.', tokens: [] },
      { when: 'Kapanış', what: 'Şerit yukarı kayar ve üst kenarda kaybolur. Ekrana dokunulursa hareket orada biter.', tokens: ['motion.open'] },
      { when: 'Azaltılmış hareket', what: 'Kaymaz, olduğu yerde 150 ms içinde silinir.', tokens: ['motion.reduced'] },
    ],
  },
  writing: {
    rules: ['Başlık durumu söyler, açıklama yolu gösterir.', 'Teknik kelime geçmez: "server", "network", "sync" yazılmaz.', 'Aceleye getirmez, geri sayım yapmaz.'],
    examples: [
      { audience: 'child', good: 'No internet right now. Lessons on this phone still work.', bad: 'Connection lost! Please check your network.' },
      { audience: 'child', good: 'You are back online.', bad: 'Hurry, new lessons are waiting!' },
      { audience: 'adult', good: 'Reports will not open on Sunday between 02:00 and 04:00.', bad: 'Scheduled maintenance: some services may be degraded.' },
      { audience: 'adult', good: 'This account closes on 1 March. Download the reports before that day.', bad: 'Act now to keep your data!' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Önce eyleme, sonra kapatma butonuna gelir.' },
      { keys: 'Enter ya da Boşluk', does: 'Odaktaki butona basar. Şerit kapanınca odak geldiği yere döner.' },
    ],
    says: ['Note: No internet right now. Lessons on this phone still work.', 'Close, button'],
    notes: ['Şerit gelince ekran okuyucu onu kendiliğinden söyler. `danger` olan web\'de beklemeden, öbürleri sırası gelince okunur.', 'Web\'de adını başlığından alan bir bölgedir, ekran okuyucuyla bölgeler arasında gezerken bulunur.'],
  },
  related: ['Alert', 'Toast', 'PageHeader'],
} satisfies ComponentDoc;
