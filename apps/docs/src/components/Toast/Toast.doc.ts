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
      { name: 'Haber', selector: '.ds-notice__title', text: 'Ne olduğunu bir cümleyle söyler.' },
      { name: 'Eylem', selector: '.ds-notice__action', text: 'İsteğe bağlı tek iş. Aynı iş ekranda da bulunur.' },
      { name: 'Kapat', selector: '.ds-icon-button', text: 'Süreyi beklemeden kapatır.' },
    ],
  },
  rules: [
    { id: 'short', audience: 'adult', do: 'Haber bir cümle.', dont: 'Haber bir paragraf.', why: 'Haber altı saniye durur. Uzun yazı okunmadan gider.' },
    { id: 'not-an-error', audience: 'adult', do: 'Sorun kendi alanında yazıyor.', dont: 'Sorun haberle söyleniyor.', why: 'Haber gidince ne yapılacağı da gider. Sorun çözülene kadar yerinde durmalı.' },
    { id: 'not-for-answers', do: 'Cevabın sonucu alttaki çubukta.', dont: 'Cevabın sonucu yukarıdaki haberde.', why: 'Çocuk cevap verirken aşağıya bakar. Sonuç, basılan yerin yanında olur.' },
  ],
  behavior: [
    { topic: 'Renkli zemin', text: '`variant: "tinted"` kutuyu tonun rengine boyar. Verilmezse kutu beyazdır, `danger` her zaman renklidir.' },
    { topic: 'Kalan süreyi göstermek', text: '`showTime: true` kutunun altına kısalan bir çizgi koyar; süre bitince haber gider. Çizgi süreyle birlikte durur ve yalnızca yetişkin ekranında çizilir: çocuk ekranında geri sayım yoktur.' },
    { topic: 'Kurulum', text: '`ToastProvider` uygulamanın kökünde bir kez durur. Haber `useToast().show(...)` ile verilir.' },
    { topic: 'Yer', text: 'Ekranın üstünde, ortada durur. Telefonda ana buton alttadır, haber onu örtmez. Geniş ekranda da ortadadır: sağ üstte sayfanın ana butonu durur, pencere kapanınca odak ona döner.' },
    { topic: 'Süre', text: 'Altı saniye. Dokunurken, üstündeyken ya da odaktayken beklenir. `duration` verilirse o geçerlidir.' },
    { topic: 'İçinde iş varsa', text: 'Web’de kapatılana kadar durur. Native’de on saniye durur, ekran okuyucu açıkken o da kapanmaz.' },
    { topic: 'Sıra', text: 'Aynı anda tek haber görünür, öbürleri sırada bekler. Aynı kimlikle verilen haber yerinde yenilenir.' },
    { topic: 'Kapatma', text: 'Kapat butonu, Esc ya da yukarı itmek kapatır.' },
    { topic: 'Kitle', text: 'Haber, onu çağıran ekranın kitlesiyle görünür. Yetişkin ekranından gelen büyük yazılmaz, çocuk ekranında kırmızı haber uyarır.' },
    { topic: 'Pencere açıkken', text: 'Haber en üstteki pencerenin üstünde görünür. Pencere kapanınca süresi baştan başlamadan sayfada kalır.' },
    { topic: 'React dışından', text: '`createToastQueue()` ile açılan sıra `queue` olarak verilir; haber bir servis dosyasından da gösterilir.' },
    { topic: 'Dar kap', text: 'Ekranın iki kenarından içeride durur, iş butonu yazının altına iner.' },
    { topic: 'Uzun metin', text: 'Başlık ve açıklama alt satıra iner, kesilmez. Uzun haber için `Alert` daha uygundur.' },
    { topic: 'Boş hâl', text: 'Yoktur: haber yokken ekranda hiçbir şey durmaz. Okuyucunun dinlediği bölge görünmez.' },
    { topic: 'Hata hâli', text: 'Yarıda kalan iş yetişkin ekranında `danger` tonuyla ve “Send again” gibi bir işle verilir, okunup kapatılana kadar bekler. Düzeltilmesi gereken hata `Alert` ile kalıcı yazılır.' },
  ],
  motion: {
    story: 'Live',
    moments: [
      { when: 'Gelince', what: 'Yukarıdan iner ve belirir.', tokens: ['motion.open', 'motion.fade'] },
      { when: '`showTime` verilince', what: 'Alttaki çizgi süre boyunca aynı hızla kısalır. Süre durunca o da durur.', tokens: [] },
      { when: 'Gidince', what: 'Yukarı çıkar ve solar. İnerken kapatılırsa bulunduğu yerden döner.', tokens: ['motion.close', 'motion.fade'] },
      { when: 'Sırada haber varsa', what: 'Öndeki gidince sıradaki yukarıdan iner. İki haber üst üste durmaz.', tokens: ['motion.open', 'motion.fade'] },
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
    notes: ['Haber gelince okunur, odak yerinden oynamaz.', 'iOS’ta iki parmakla Z çizmek haberi kapatır.', 'İçinde iş olan habere klavyeyle ya da okuyucuyla ulaşmak zaman ister. Bu yüzden web’de kendiliğinden kapanmaz.'],
  },
  related: ['Alert', 'Banner', 'Dialog', 'FeedbackBar'],
} satisfies ComponentDoc;
