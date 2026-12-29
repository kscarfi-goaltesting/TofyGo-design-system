import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Sayfanın içinde durur ve bir durumu, onunla birlikte ne yapılacağını anlatır.',
  when: ['Sayfanın bir bölümünü etkileyen durumu anlatmak için: mikrofon kapalı, dosya büyük.', 'Bir işin sonucunu sayfada bırakmak için: kelime deftere girdi.', 'Geri dönüşü olmayan bir işten önce yetişkine ne olacağını söylemek için.'],
  whenNot: [
    { text: 'Birkaç saniye görünüp gidecek kısa haberse', use: 'Toast' },
    { text: 'Bütün ekranı ilgilendiriyorsa, örneğin internet yoksa', use: 'Banner' },
    { text: 'Sorunun sonucunu söylüyorsa', use: 'FeedbackBar' },
    { text: 'Tek bir alanla ilgiliyse alanın kendi `message` cümlesi yeter', use: 'TextField' },
    { text: 'Devam etmeden önce onay gerekiyorsa', use: 'Dialog' },
  ],
  anatomy: {
    story: 'WithAction',
    parts: [
      { name: 'Zemin', selector: '.ds-alert', text: 'Kendiliğinden her tonda aynı sakin liladır. `variant="tinted"` zemini ve kenarı tonun rengine boyar.' },
      { name: 'İkon yastığı', selector: '.ds-notice__icon', text: 'Sakin kutuda tonu bu küçük daire taşır. İkonu tondan gelir, `icon` ile değişir.' },
      { name: 'Başlık', selector: '.ds-notice__title', text: 'Ne olduğunu söyler. Tek başına okununca da anlaşılır.' },
      { name: 'Açıklama', selector: '.ds-notice__description', text: 'Ne yapılacağını söyler. En fazla iki cümle.' },
      { name: 'Eylem', selector: '.ds-notice__action', text: 'İsteğe bağlı tek iş. Sessiz ve küçük butondur.' },
    ],
  },
  rules: [
    { id: 'next-step', do: 'Ne olduğu ve ne yapılabileceği yazıyor.', dont: 'Yalnızca sorun yazıyor.', why: 'Yolu yazılmayan sorun çocuğu durdurur. Çocuk uygulamanın bozulduğunu sanır ve çıkar.' },
    { id: 'quiet-action', do: 'İçindeki eylem sessiz buton.', dont: 'İçindeki eylem dolu mor buton.', why: 'Ekranın ana butonu zaten altta duruyor. İkinci mor buton, asıl işi bölen bir seçim yaratır.' },
    { id: 'one-box', do: 'Aynı konudaki bilgiler tek kutuda.', dont: 'Her cümle kendi kutusunda.', why: 'Üst üste duran kutular birbirini bastırır. Göz hepsini birden atlar, önemli olan da okunmaz.' },
    { id: 'danger-rare', audience: 'adult', do: 'Kırmızı, geri alınamayan işi ve başarısız olan kaydı anlatıyor.', dont: 'Sıradan bir not da kırmızı.', why: 'Kırmızı sık görülürse ağırlığı kalmaz. Gerçekten önemli olan gün kimse durup okumaz.' },
    { id: 'one-tint', do: 'Yalnızca en önemli kutu renkli.', dont: 'Sayfadaki her kutu renkli.', why: 'Her şey renkliyken hiçbiri öne çıkmaz. Rengi, kişinin ilk görmesi gereken habere verin.' },
  ],
  behavior: [
    { topic: 'Renkli zemin', text: '`variant="tinted"` ile zemin, kenar ve ikon yastığı tonun rengini alır. `danger` her zaman renklidir. Yeşil ve sarı kutu koyu temada da ışıklı kalır, yazısı koyudur.' },
    { topic: 'Dar kap', text: 'Eylem yazının altına iner ve yazıyla aynı hizada başlar.' },
    { topic: 'Geniş kap', text: 'Kutu 680 px genişlikte durur. Kap 600 px olunca eylem yazının sağına geçer.' },
    { topic: 'Uzun metin', text: 'Yazı alt satıra iner, kesilmez. İkon başlığın ilk satırının yanındadır; en uzun kelime sığmazsa üstüne çıkar.' },
    { topic: 'Sonradan gelen bilgi', text: '`live` verilir ve ekran okuyucu bilgiyi hemen söyler. Sayfayla birlikte gelende gerekmez.' },
    { topic: 'Kapatma', text: 'Kapatma butonu yoktur. Durum düzelince uygulama kutuyu kaldırır.' },
    { topic: 'Boş hâl', text: 'Yoktur: söylenecek durum yoksa kutu çizilmez, yeri de ayrılmaz.' },
    { topic: 'Hata hâli', text: 'Hatayı anlatmanın yolu budur: çocukta `not-yet`, yetişkinde `danger` tonu, bir cümle ve bir iş.' },
  ],
  motion: {
    story: 'Live',
    moments: [
      { when: '`live` ile sonradan gelince', what: 'Yukarıdan iner ve belirir, ikonu bir kez oturur. Web’de önce yeri açılır.', tokens: ['motion.open', 'motion.fade', 'motion.place', 'delay.answer'] },
      { when: 'Kalkınca', what: 'Web’de geldiği yoldan döner. Native’de hemen gider, ekranı bekletmez.', tokens: ['motion.close'] },
      { when: 'Altındakiler', what: 'Web’de eski yerinden yenisine kayar, sayfa zıplamaz.', tokens: ['motion.slide'] },
      { when: 'Sayfayla birlikte gelince', what: 'Hareket yoktur; ilk okunan şey yerindedir.', tokens: [] },
    ],
  },
  writing: {
    rules: ['Başlık olanı söyler, açıklama ne yapılacağını.', 'Suçlu aranmaz, teknik kelime geçmez.', 'Başlığın sonunda nokta olmaz.', 'İçinde Tofy ve şaka bulunmaz.'],
    examples: [
      { audience: 'child', good: 'Your microphone is off. You can still listen.', bad: 'Microphone access denied!' },
      { audience: 'child', good: 'Pick one more word first.', bad: 'You missed a word.' },
      { audience: 'adult', good: 'Two files are over 10 MB. Pick smaller ones to add them.', bad: 'Upload failed: size limit exceeded' },
      { audience: 'adult', good: 'Deleting is permanent. Stamps and reports go with the account.', bad: 'Warning! This action is irreversible!' },
    ],
  },
  accessibility: {
    keyboard: [{ keys: 'Tab', does: 'İçindeki eyleme gelir. Kutunun kendisi odak almaz.' }],
    says: ['Note: Your microphone is off', 'Done: Saved to your notebook. Find it on the passport page.', 'Important: Deleting is permanent'],
    notes: ['Tonun kelimesi başlıktan önce okunur, ekranda yazmaz. Renk ve ikon görülmese de haberin türü anlaşılır.', 'Web\'de `live` ve `danger` birlikteyse okuyucu sözünü keser. Öbür tonlar ve native, okuyucunun susmasını bekler.'],
  },
  related: ['Banner', 'Toast', 'FeedbackBar', 'Dialog'],
} satisfies ComponentDoc;
