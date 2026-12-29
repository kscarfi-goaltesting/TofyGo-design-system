import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Formun üstünde düzeltilecekleri sayar, her satır kişiyi kendi alanına götürür.',
  when: ['Gönderilen formda iki ya da daha çok alan düzeltilecekse.', 'Sunucu, sayfada alanı olmayan bir hata döndürdüyse.'],
  whenNot: [
    { text: 'Tek hata varsa: odak alana gider, cümle orada okunur', use: 'FieldMessage' },
    { text: 'Form bileşenini kullanıyorsanız: listeyi o çizer', use: 'Form' },
    { text: 'Haber bir forma ait değilse', use: 'Alert' },
  ],
  anatomy: {
    story: 'WithoutField',
    parts: [
      { name: 'İkon', selector: '.ds-error-summary__title .ds-status-icon', text: 'Ünlem. Rengi göremeyen de hatayı biçiminden tanır.' },
      { name: 'Başlık', selector: '.ds-error-summary__title > span:last-child', text: 'Kaç şeyin düzeltileceğini söyler. Kutunun ekran okuyucudaki adı da odur.' },
      { name: 'Alansız satır', selector: '.ds-error-summary__item:first-child', text: 'Sayfada düzelteceği alan yoktur. Basılmaz, başta durur ve kalın yazılır.' },
      { name: 'Alanın adı', selector: '.ds-error-summary__item:nth-child(2) .ds-error-summary__name', text: 'Alanın ekrandaki adıyla aynıdır.' },
      { name: 'Cümle', selector: '.ds-error-summary__item:nth-child(2) .ds-error-summary__words > :last-child', text: 'Alanın altında yazan cümlenin aynısı.' },
      { name: 'Ok', selector: '.ds-error-summary__item:nth-child(2) .ds-icon', text: 'Satırın bir yere götürdüğünü gösterir. Alan düzelince yerine tik gelir.' },
    ],
  },
  rules: [
    { id: 'same-sentence', audience: 'adult', do: 'Listedeki cümle alanın altındakiyle aynı.', dont: 'Aynı hata iki yerde iki ayrı cümle.', why: 'Kişi listede okuduğunu alanda arar. Aynı cümleyi görünce doğru yerde olduğunu anlar.' },
    { id: 'above-fields', audience: 'adult', do: 'Liste alanların üstünde.', dont: 'Liste butonun altında, gözden uzakta.', why: 'Üstteki liste önce okunur ve sırayla aşağı götürür. Alttaki, düzeltilecek yerin ters yönündedir.' },
    { id: 'only-many', audience: 'adult', do: 'Tek hatada yalnızca alanın kendi cümlesi.', dont: 'Tek hata için bir liste.', why: 'Tek satırlık liste fazladan bir duraktır. Aynı cümle iki kez okunur.' },
    { id: 'what-to-do', audience: 'adult', do: 'Satır ne yapılacağını söylüyor.', dont: 'Satır yalnızca geçersiz diyor.', why: 'Kişi listeye bakıp ne yapacağını bilmek ister. "Geçersiz" sözü bir adım vermez.' },
  ],
  behavior: [
    { topic: 'Satıra basınca', text: 'Odak alana gider, ekran alanı görünür yere getirir. `Form` içinde bunu form yapar; tek başına kullanınca `onSelect` alanın adını verir.' },
    { topic: 'Sıra', text: 'Satırlar alanların sayfadaki sırasındadır. Alanı olmayan hata başta durur.' },
    { topic: 'Bir alan düzelince', text: 'Satırı yerinde kalır, yeşile döner ve tik alır; başlıktaki sayı azalır. Alttaki alanlar yazarken yerinden oynamaz.' },
    { topic: 'Hepsi düzelince', text: 'Kutu aynı boyda yeşile döner ve "All fixed" der. Form kabul edilince kalkar.' },
    { topic: 'Dar kap', text: 'Düzen değişmez: ad üstte, cümle altında, ok satırın sonundadır.' },
    { topic: 'Uzun metin', text: 'Ad ve cümle alt satıra iner, kesilmez. Satırın dokunma yüksekliği 48 pikselden az olmaz.' },
    { topic: 'Boş hâl', text: '`errors` boşsa hiçbir şey çizilmez. Koşula bağlaman gerekmez.' },
    { topic: 'Hata hâli', text: 'Bileşenin kendisi hata hâlidir. Çocuk ekranında kullanılmaz: orada tek alan ve sarı `not-yet` vardır.' },
  ],
  motion: {
    story: 'Fixing',
    moments: [
      { when: 'Liste gelir', what: 'Önce yeri kayarak açılır, sonra kutu yukarıdan iner.', tokens: ['motion.slide', 'delay.answer', 'motion.open', 'motion.fade'] },
      { when: 'Bir alan düzelir', what: 'Satırın zemini yeşile döner, ok yerini tike bırakır. Hiçbir satır yer değiştirmez.', tokens: ['motion.state'] },
      { when: 'Satıra basılır', what: 'Satır yerinden oynamaz, zemini değişir.', tokens: ['motion.press-in', 'motion.press-out'] },
    ],
  },
  writing: {
    rules: ['Başlık kaç şey olduğunu söyler, kişiyi suçlamaz.', 'Satır alanın adıyla başlar, ne yapılacağıyla biter.', 'Alanı olmayan hatada çıkış yolu da yazılır.'],
    examples: [
      { audience: 'adult', good: '2 things to fix', bad: 'Form submission failed!' },
      { audience: 'adult', good: 'Class name. Write a name.', bad: 'Name is a required field.' },
      { audience: 'adult', good: 'This class is full. Ask your school for more seats.', bad: 'Error 409.' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Satırları sırayla gezer. Basılmayan satırda durmaz.' },
      { keys: 'Enter ya da Boşluk', does: 'Satırın alanına götürür.' },
    ],
    says: ['3 things to fix, group', 'Class name Write a name., button', 'Class name Write a name. Fixed, button', 'All fixed'],
    notes: [
      '`Form` içinde gönderince odak kutuya taşınır ve adı okunur. Tek başına çizilen listede başlık bir kez duyurulur.',
      'Native’de ekran okuyucunun imleci başlığa gider. Oradan sağa kaydırınca satırlar okunur.',
    ],
  },
  related: ['Form', 'FieldMessage', 'TextField', 'Alert'],
} satisfies ComponentDoc;
