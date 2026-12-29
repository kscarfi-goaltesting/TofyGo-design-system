import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Kısa bir yazının girildiği alan: etiketi, yardımı ve sonucu hep birlikte durur.',
  when: ['Bir satırı geçmeyen yazı için: sınıf adı, e-posta, kelime.', 'Yazılacak şey önceden bilinmiyorsa.'],
  whenNot: [
    { text: 'Birkaç cümle yazılacaksa', use: 'Textarea' },
    { text: 'Az sayıda hazır seçenek varsa', use: 'RadioGroup' },
    { text: 'Sayı seçilecekse', use: 'NumberInput' },
    { text: 'Liste süzülecekse', use: 'SearchField' },
  ],
  anatomy: {
    story: 'Danger',
    parts: [
      { name: 'Etiket', selector: '.ds-field__label', text: 'Hep görünür. Ne yazılacağını söyler.' },
      { name: 'Kutu', selector: '.ds-field__box', text: 'Boyu, aynı boydaki butonla aynıdır.' },
      { name: 'Yazı', selector: '.ds-field__control', text: 'En az 16 px. Küçük olsa iPhone sayfayı büyütürdü.' },
      { name: 'Mesaj', selector: '.ds-field__message', text: 'İkonu ve cümlesi vardır, yalnızca renkle anlatmaz.' },
    ],
  },
  rules: [
    { id: 'label-stays', audience: 'adult', do: 'Etiket kutunun üstünde.', dont: 'Etiket yok, yalnızca örnek yazı var.', why: 'Örnek yazı ilk harfte silinir. Yazan kişi ne istendiğini unutunca dönüp bakamaz.' },
    { id: 'say-the-fix', do: 'Mesaj ne yapılacağını söylüyor.', dont: 'Mesaj yalnızca "geçersiz" diyor.', why: 'Suçlayan kelime yardım etmez. Kısa bir örnek hatayı hemen düzelttirir.' },
    { id: 'width-fits', do: 'Birim kutunun içinde yazıyor.', dont: 'Birim etikette unutulmuş, sayı çıplak.', why: 'Yazan kişi 12’nin dakika mı kelime mi olduğunu o an görmeli.' },
  ],
  behavior: [
    { topic: 'Dar kap', text: 'Kabının genişliğini doldurur. Uzun etiket ikinci satıra iner.' },
    { topic: 'Uzun yazı', text: 'Kutu uzamaz, yazı içinde kayar. Uzun metin için Textarea vardır.' },
    { topic: 'Sınır', text: '`maxLength` verilince kalan harf sayısı altta yazar. Alan dolunca ekran okuyucu bunu bir kez söyler.' },
    { topic: 'Hata hâli', text: '`status="danger"` ile kırmızı kenar, ikon ve `message` birlikte gelir. Çocuk ekranında aynı işi sarı `not-yet` görür. Kutu kıpırdamaz, yazı silinmez.' },
    { topic: 'Kapalı ve salt okunur', text: 'Salt okunur yazı seçilip kopyalanır. Kapalı alan seçilmez.' },
    { topic: 'Form sıfırlanınca', text: 'Web’de alan ilk yazısına döner. Bunu `name` alan bütün alanlar yapar. Dışarıdan yönetilen alan ilk değerini `onChange` ile ister.' },
    { topic: 'Uyarı zamanı', text: '`onBlur` alandan çıkınca çalışır. Uyarıyı orada gösterin; yazarken çıkan uyarı kişiyi böler.' },
    { topic: 'Boş hâl', text: '`placeholder` yalnızca örnek gösterir, etiketin yerini tutmaz. Yazınca kaybolur.' },
  ],
  motion: {
    story: 'Checking',
    moments: [
      { when: 'Sonuç gelince', what: 'Cümle kutunun altından iner ve belirir, ikonu bir kez oturur. Kenarın rengi geçişle değişir.', tokens: ['motion.place', 'motion.fade', 'motion.state'] },
      { when: 'Düzelince', what: 'Cümle geldiği yere döner ve solar.', tokens: ['motion.close'] },
      { when: 'Alana girince', what: 'Odak halkası anında gelir; geçiş beklemez.', tokens: [] },
    ],
  },
  writing: {
    rules: ['Etiket bir addır: "Class name".', 'Örnek, gerçek bir örnektir ve açıkça örnek olduğu anlaşılır.', 'Mesaj önce ne yapılacağını söyler.'],
    examples: [
      { audience: 'child', good: 'Write the word you hear.', bad: 'Invalid input' },
      { audience: 'adult', good: 'E-posta adresinde @ olmalı.', bad: 'Hata: geçersiz biçim' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Alana gelir.' },
      { keys: 'Enter', does: '`onSubmit` verilmişse yazıyı gönderir.' },
    ],
    says: ['Class name, text field', 'Class name, text field, Write a name first.'],
    notes: ['Mesaj ve yardım yazısı alanla birlikte okunur.', 'Çocuktan ad, okul, adres ve telefon istenmez. Bu alanlar yalnızca yetişkin ekranındadır.'],
  },
  related: ['Textarea', 'PasswordField', 'SearchField', 'Fieldset'],
} satisfies ComponentDoc;
