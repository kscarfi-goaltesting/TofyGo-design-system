import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Kısa bir yazıyı panoya alan buton: sınıf kodu, davet bağlantısı.',
  when: ['Yetişkin bir kodu ya da bağlantıyı başka bir yere yapıştıracaksa.', 'Yazı elle yazılamayacak kadar uzun ya da karışıksa.'],
  whenNot: [
    { text: 'Bağlantı başka bir telefonda açılacaksa', use: 'QRCode' },
    { text: 'Bağlantı buradan bir kişiye gönderilecekse', use: 'Button' },
    { text: 'Yazı değiştirilebiliyorsa', use: 'TextField' },
  ],
  anatomy: {
    story: 'Danger',
    parts: [
      { name: 'Buton', selector: '.ds-button', text: 'Ölçüsü ve görünüşü aynı boydaki Button ile aynıdır.' },
      { name: 'Yazı', selector: '.ds-copy-button__label .ds-button__label', text: 'Neyin kopyalandığı. Kopyalanınca yerini 1,5 saniye "Copied" alır.' },
      { name: 'Cümle', selector: '.ds-field__said', text: 'Yalnızca kopyalanamayınca gelir. Uyarı ikonuyla ve kırmızı yazar: ne olduğunu ve ne yapılacağını söyler.' },
      { name: 'Metin', selector: '.ds-copy-button__value', text: 'Kopyalanamayan yazı. Bir dokunuş hepsini seçer.' },
    ],
  },
  rules: [
    { id: 'says-what', do: 'Yazı neyi kopyaladığını söylüyor.', dont: 'İki butonda da yalnızca "Copy" yazıyor.', why: 'Hangisi kodu, hangisi bağlantıyı alıyor belli değil. Ekran okuyucu da ikisine aynı adı söyler.' },
    { id: 'icon-by-value', do: 'İkon, kopyaladığı kodun yanında.', dont: 'İkon tek başına.', why: 'İkon neyi kopyaladığını söylemez. Kod hemen yanında yazınca anlaşılır.' },
    { id: 'no-toast', do: 'Sonucu butonun kendisi söylüyor.', dont: 'Aynı sonucu bir de Toast söylüyor.', why: 'Göz zaten butonda. Ekran okuyucu da aynı sözü iki kez okur.' },
  ],
  behavior: [
    { topic: 'Kopyalanınca', text: 'İkon onay işaretine, yazı "Copied" sözüne döner. 1,5 saniye sonra eski hâline gelir. Toast gerekmez.' },
    { topic: 'Genişlik', text: 'İki sözün uzun olanına göre baştan ayrılır. Söz değişince buton da komşuları da kaymaz.' },
    { topic: 'Dar kap', text: 'Genişliği yazısı kadardır ve kabını aşmaz. Yazısız butonda cümle ikonun yanına sığmazsa altına iner, yandaki kod bölünmez.' },
    { topic: 'Uzun metin', text: 'Yazı ikinci satıra iner, kesilmez. Kopyalanamayan uzun bağlantı kutusunda satırlara bölünür.' },
    { topic: 'Boş hâl', text: 'Yoktur. Kod daha gelmediyse butonu `disabled` yapın.' },
    { topic: 'Hata hâli', text: 'Pano kapalıysa cümle ve metin altta durur, yeniden basılana kadar kalkmaz. Metin web\'de seçili gelir, telefonda uzun basınca seçilir. `iconOnly` verilmişse metin zaten yanındadır: yalnızca cümle, ikonun yanına gelir.' },
    { topic: 'Pano', text: 'Web\'de tarayıcının panosu kullanılır. Telefonda `expo-clipboard` kurulur ve `AppProvider clipboard={Clipboard.setStringAsync}` ile verilir.' },
    { topic: 'Kitle', text: 'Yalnızca yetişkin ekranında durur. Çocuk ekranında geliştiriciyi uyarır.' },
  ],
  motion: {
    moments: [
      { when: 'Basınca', what: '2 px iner ve bir ton koyulaşır, bırakınca döner.', tokens: ['motion.press-in', 'motion.press-out', 'motion.trace'] },
      { when: 'Kopyalanınca', what: 'Yazı silinir, "Copied" belirir, onay işareti yerine oturur.', tokens: ['motion.fade', 'motion.check'] },
      { when: '1,5 saniye sonra', what: 'Aynı yoldan ilk yazıya döner.', tokens: ['motion.fade'] },
      { when: 'Kopyalanamayınca', what: 'Cümle ve metin yukarıdan yerine iner.', tokens: ['motion.place', 'motion.fade'] },
      { when: 'Yeniden basınca', what: 'Cümle ve metin geldiği yere döner.', tokens: ['motion.close'] },
    ],
  },
  writing: {
    rules: ['"Copy" ile başlar, ne kopyalandığıyla biter: "Copy class code".', '"Click" ve "tap" yazılmaz, buton zaten basılır.', 'Sonunda nokta olmaz.'],
    examples: [
      { audience: 'adult', good: 'Copy class code', bad: 'Copy' },
      { audience: 'adult', good: 'Copy invite link', bad: 'Click here to copy the link' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Butona gelir. Kapalı butona da gelir.' },
      { keys: 'Enter, Boşluk', does: 'Kopyalar.' },
    ],
    says: ['Copy class code, button', 'Copied', 'It did not copy. Select the text and copy it.'],
    notes: ['"Copied" görünürken butonun adı değişmez, sonuç ayrıca duyurulur. Adıyla aranan buton hep bulunur.', 'Yazısız hâlinde ad `label` değerinden gelir.', 'Sonuç renkle değil ikon ve kelimeyle anlatılır.'],
  },
  related: ['Button', 'IconButton', 'QRCode', 'TextField', 'Toast'],
} satisfies ComponentDoc;
