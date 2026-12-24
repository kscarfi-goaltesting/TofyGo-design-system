import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Yapılan işin olduğunu söyleyip kendiliğinden giden kısa haber.',
  when: ['İş bitti ve ekranda başka bir işareti yok: "Report saved".', 'Bir iş geri alınabilir: "Word taken out", "Bring it back".'],
  whenNot: [
    { text: 'Bilgi okunmadan gitmemeliyse', use: 'Alert' },
    { text: 'Sayfanın tamamını ilgilendiriyorsa', use: 'Banner' },
    { text: 'Yanıt bekleniyorsa', use: 'Dialog' },
    { text: 'Bir cevabın sonucuysa', use: 'FeedbackBar' },
    { text: 'Bir alanın hatasıysa', use: 'TextField' },
  ],
  anatomy: {
    story: 'WithAction',
    parts: [
      { name: 'Haber', selector: '.tg-notice__title', text: 'Ne olduğunu bir cümleyle söyler.' },
      { name: 'Eylem', selector: '.tg-notice__action', text: 'İsteğe bağlı tek iş. Aynı iş ekranda da bulunur.' },
      { name: 'Kapat', selector: '.tg-icon-button', text: 'Süreyi beklemeden kapatır.' },
    ],
  },
  rules: [
    { id: 'short', audience: 'adult', do: 'Haber bir cümle.', dont: 'Haber bir paragraf.', why: 'Haber altı saniye durur. Uzun yazı okunmadan gider.' },
    { id: 'not-an-error', audience: 'adult', do: 'Sorun kendi alanında yazıyor.', dont: 'Sorun haberle söyleniyor.', why: 'Haber gidince ne yapılacağı da gider. Sorun çözülene kadar yerinde durmalı.' },
    { id: 'not-for-answers', do: 'Cevabın sonucu alttaki çubukta.', dont: 'Cevabın sonucu yukarıdaki haberde.', why: 'Çocuk cevap verirken aşağıya bakar. Sonuç, basılan yerin yanında olur.' },
  ],
  behavior: [
    { topic: 'Kurulum', text: '`ToastProvider` uygulamanın kökünde bir kez durur. Haber `useToast().show(...)` ile verilir.' },
    { topic: 'Yer', text: 'Ekranın üstünde, ortada durur. Ana buton her zaman alttadır, haber onu örtmez.' },
    { topic: 'Süre', text: 'Altı saniye, içinde iş varsa on saniye. Dokunurken, üstündeyken ya da odaktayken beklenir.' },
    { topic: 'Sıra', text: 'Aynı anda tek haber görünür, öbürleri sırada bekler. Aynı kimlikle verilen haber yerinde yenilenir.' },
    { topic: 'Kapatma', text: 'Kapat butonu, Esc ya da yukarı itmek kapatır.' },
    { topic: 'Pencere açıkken', text: 'Native’de haber açık pencerenin arkasında kalır. Önce pencere kapatılır, sonra haber verilir.' },
    { topic: 'React dışından', text: '`createToastQueue()` ile açılan sıra `queue` olarak verilir; haber bir servis dosyasından da gösterilir.' },
  ],
  motion: {
    story: 'Live',
    moments: [
      { when: 'Gelince', what: 'Yukarıdan iner ve belirir.', tokens: ['motion.open', 'motion.fade'] },
      { when: 'Gidince', what: 'Yukarı çıkar ve solar.', tokens: ['motion.close', 'motion.fade'] },
      { when: 'Parmakla itince', what: 'Parmağı izler. Üçte biri gittiyse kapanır, yoksa yerine döner.', tokens: ['motion.open'] },
      { when: 'Azaltılmış harekette', what: 'Kaymaz, yerinde belirir ve solar.', tokens: ['motion.fade'] },
    ],
  },
  writing: {
    rules: ['Olanı söyler: "Report saved".', '"Successfully" gibi süsler yazılmaz.', 'Eylem bir fiildir ve sonucu söyler: "Bring it back".'],
    examples: [
      { audience: 'child', good: 'Saved to your notebook', bad: 'Your word was saved successfully' },
      { audience: 'adult', good: 'Rapor kaydedildi', bad: 'İşlem başarıyla tamamlandı' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Haberin butonlarına gelir. Odaktayken haber gitmez.' },
      { keys: 'Esc', does: 'Haberi kapatır, odak geldiği yere döner.' },
    ],
    says: ['Done: Report saved', 'Messages, region'],
    notes: ['Haber gelince okunur, odak yerinden oynamaz.', 'Native’de ekran okuyucu açıkken içinde iş olan haber kendiliğinden kapanmaz.'],
  },
  related: ['Alert', 'Banner', 'Dialog', 'FeedbackBar'],
} satisfies ComponentDoc;
