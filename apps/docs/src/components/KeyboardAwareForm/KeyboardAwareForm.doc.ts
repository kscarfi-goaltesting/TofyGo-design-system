import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'iOS ve Android’de klavye açılınca odaktaki alanı ve ana butonu görünür tutan form kabı.',
  when: ['Ekranda en az bir yazı alanı vardır.', 'Ana buton klavye açıkken de basılabilmelidir.', 'Form ekrandan uzundur.'],
  whenNot: [
    { text: 'Yazı alanı bir pencerenin içindeyse. Pencere klavyeyi kendi izler', use: 'Dialog' },
    { text: 'Yalnızca rakam girilecekse', use: 'NumberPad' },
    { text: 'Web’de. Orada tarayıcı alanı kendisi görünür yere kaydırır' },
  ],
  anatomy: {
    parts: [
      { name: 'Alan', selector: 'input', text: 'Odaklanınca klavyenin üstüne kayar.' },
      { name: 'Ana buton', selector: '[data-testid=footer] [role=button]', text: '`footer` ile verilir, klavyeyle birlikte yükselir.' },
    ],
  },
  rules: [
    { id: 'button-in-footer', do: 'Ana buton klavyenin üstünde duruyor.', dont: 'Ana buton alanların altında kalıyor.', why: 'Klavye açılınca buton kaybolur. Çocuk klavyeyi nasıl kapatacağını bilemez.' },
    { id: 'title-outside', audience: 'adult', do: 'Başlık formun üstünde, yerinde duruyor.', dont: 'Başlık alanlarla birlikte kayıyor.', why: 'Kullanıcı alan doldururken hangi ekranda olduğunu görmeye devam eder.' },
    { id: 'only-action-in-footer', audience: 'adult', do: 'Altta yalnızca ana buton var.', dont: 'Altta açıklama ve buton birlikte.', why: 'Klavye açıkken görünen yer azdır. Açıklama alanın altına yazılır.' },
  ],
  behavior: [
    { topic: 'Odaktaki alan', text: 'Klavyenin ya da alttaki butonun en az 24 piksel üstüne kayar. Altındaki bir satırlık ileti de görünür. Uzun yazıda imleç izlenir.' },
    { topic: 'Alt parça', text: 'Klavyeyle birlikte yükselir ve iner. Güvenli alan payı klavyenin arkasında kalır.' },
    { topic: 'Butona dokunmak', text: 'Klavye açıkken ilk dokunuş sayılır. Önce klavyeyi kapatmak gerekmez.' },
    { topic: 'Ekranın içinde', text: '`SafeAreaScreen` içinde kenardan kenara uzanır. Ekranın `scroll` seçeneği açılmaz, form kendisi kayar.' },
    { topic: 'Dar kap', text: 'Form ekranın genişliğini alır. Yatay telefonda klavyeden kalan yer kısalır, form içinde kayar.' },
    { topic: 'Uzun metin', text: 'Alan uzayınca form kayar, imleç klavyenin üstünde kalır.' },
    { topic: 'Boş hâl', text: 'Yoktur: alanı olmayan ekranda gerekmez.' },
    { topic: 'Hata hâli', text: 'Kendi hata hâli yoktur. Eksik alanın mesajı alanın altındadır, uygulama odağı oraya taşır.' },
  ],
  motion: {
    moments: [{ when: 'Klavye açılınca ve kapanınca', what: 'Alt parça ve alanlar klavyenin kendi hızıyla yol alır. Ayrı bir süre yoktur.', tokens: [] }],
  },
  writing: {
    rules: ['Ana buton işi söyler: "Create class".', 'Yardım yazısı alanın altındadır, butonun üstünde değil.'],
    examples: [
      { audience: 'child', good: 'Continue', bad: 'Submit the form' },
      { audience: 'adult', good: 'Sınıfı oluştur', bad: 'Gönder' },
    ],
  },
  accessibility: {
    keyboard: [{ keys: 'Tab', does: 'Dış klavyede sonraki alana geçer. Alan görünür yere kayar.' }],
    says: ['Class name, text field', 'Create class, button'],
    notes: ['Azaltılmış harekette de alt parça klavyeyle birlikte yükselir. Yoksa klavyenin altında kalır.', 'Önce alanlar, sonra alttaki buton okunur.', 'Klavye açılınca ekran okuyucunun imleci alanda kalır.'],
  },
  related: ['SafeAreaScreen', 'TextField', 'Fieldset', 'Button'],
} satisfies ComponentDoc;
