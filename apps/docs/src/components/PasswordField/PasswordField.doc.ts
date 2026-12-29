import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Şifreyi gizli yazdırır, istenince gösterir.',
  when: ['Ebeveyn ya da öğretmen hesabına girerken.', 'Yeni bir şifre belirlenirken: `purpose="new"` ve `rules` ile.'],
  whenNot: [
    { text: 'Çocuk giriş yapacaksa: çocuk şifre yazmaz, kod girer', use: 'PinInput' },
    { text: 'Kısa bir sayı kodu isteniyorsa', use: 'PinInput' },
    { text: 'Yazılan gizli değilse', use: 'TextField' },
  ],
  anatomy: {
    story: 'NewPassword',
    parts: [
      { name: 'Etiket', selector: '.ds-field__label', text: 'Hangi şifre olduğunu söyler.' },
      { name: 'Göster', selector: '.ds-field-action', text: 'Yazılanı açar ve kapatır. Odak yerinde kalır.' },
      { name: 'Kurallar', selector: '.ds-password-field__rules', text: 'Baştan görünür, yazdıkça işaretlenir.' },
    ],
  },
  rules: [
    { id: 'rules-first', do: 'Kurallar yazmadan önce görünüyor.', dont: 'Kural ancak gönderince söyleniyor.', why: 'Kişi şifresini üç kez yeniden yazmaz. Kuralı görerek bir kez yazar.' },
    { id: 'one-field', do: 'Tek alan ve göster butonu var.', dont: 'Aynı şifre iki kez yazdırılıyor.', why: 'Göster butonu yazım hatasını yakalar. İkinci alan yalnızca işi iki katına çıkarır.' },
    { id: 'few-rules', do: 'İki kural var: uzunluk ve sayı.', dont: 'Altı kural var.', why: 'Çok kural kısa ve zor hatırlanan şifre doğurur. Uzunluk tek başına daha güvenlidir.' },
  ],
  behavior: [
    { topic: 'Yapıştırma', text: 'Engellenmez. Şifre yöneticisi doldurur ve yenisini önerir.' },
    { topic: 'Göster', text: 'Alan açılınca yazı düz yazıya döner. Ekran okuyucu bunu bir cümleyle söyler.' },
    { topic: 'Kurallar', text: 'Doğruluğunu uygulama hesaplar ve `met` ile verir. Bileşen şifreyi hiçbir yere göndermez.' },
    { topic: 'Uyarı zamanı', text: '`onBlur` alandan çıkınca çalışır. Uyarıyı orada gösterin; yazarken çıkan uyarı kişiyi böler.' },
    { topic: 'Dar kap', text: 'Kabının genişliğini doldurur. Göster butonu sonda kalır, kurallar alt alta iner.' },
    { topic: 'Uzun metin', text: 'Şifre tek satırda kalır, yazdıkça kayar. Göster butonu hep görünür.' },
    { topic: 'Boş hâl', text: 'Kurallar yazmadan önce de görünür, hiçbiri işaretli değildir.' },
    { topic: 'Hata hâli', text: '`status="danger"` ile kırmızı kenar, ikon ve `message` birlikte gelir. Yazılan silinmez.' },
  ],
  motion: { moments: [{ when: 'Kural sağlanınca', what: 'Boş yuvarlak solar, yeşil onay oturur.', tokens: ['motion.fade', 'motion.check'] }] },
  writing: {
    rules: ['Kural ne yapılacağını söyler: "One number".', 'Hata cümlesi suçlamaz ve bir sonraki adımı yazar.'],
    examples: [
      { audience: 'adult', good: 'This is not your password. Try again.', bad: 'Invalid credentials' },
      { audience: 'adult', good: 'At least 10 letters', bad: 'Password too weak' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Alana, sonra göster butonuna gelir.' },
      { keys: 'Enter', does: 'Alandayken gönderir, butondayken gösterir ya da gizler.' },
    ],
    says: ['Password, secure edit text', 'Show password, button', 'The password is visible.', 'At least 10 letters, done'],
    notes: ['Kuralın durumu renkle değil, boş yuvarlak ve onayla ayrılır.'],
  },
  related: ['TextField', 'PinInput', 'Fieldset'],
} satisfies ComponentDoc;
