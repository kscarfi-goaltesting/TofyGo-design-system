import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Bir listede ad ya da kelime aratır; yazdıkça sonuç gelir.',
  when: ['Liste bir ekrana sığmıyorsa ve aranan şeyin adı biliniyorsa.', 'Çocuk not defterinde bir kelimeyi yeniden bulacaksa.', 'Öğretmen kalabalık bir sınıfta öğrenci arayacaksa.'],
  whenNot: [
    { text: 'Aranan şey seçilip forma yazılacaksa', use: 'Combobox' },
    { text: 'Birkaç seçenek hep göz önünde durabiliyorsa', use: 'SegmentedControl' },
    { text: 'Kısa bir bilgi yazılacaksa', use: 'TextField' },
  ],
  anatomy: {
    story: 'Filled',
    parts: [
      { name: 'Etiket', selector: '.ds-field__label', text: 'Neyin arandığını söyler. Yeri belliyse `hideLabel` ile gizlenir.' },
      { name: 'Büyüteç', selector: '.ds-search-field__lead', text: 'Alanın arama olduğunu anlatır. Uzun aramada yerine pati gelir.' },
      { name: 'Yazı', selector: '.ds-search-field__control', text: 'Yazıldıkça `onChange` haber verir.' },
      { name: 'Sil', selector: '.ds-field-action', text: 'Yalnızca yazı varken durur. Basınca imleç alanda kalır.' },
    ],
  },
  rules: [
    { id: 'say-what', do: 'Etiket neyin arandığını söylüyor.', dont: 'Etiket yalnızca "ara" diyor.', why: 'Ekran okuyucu alanı çevresinden ayrı okur. "Search" tek başına neyin arandığını anlatmaz.' },
    { id: 'next-step', do: 'Sonuç yokken ne yapılacağı yazıyor.', dont: 'Yalnızca sonuç olmadığı yazıyor.', why: 'Boş liste çıkmaz sokaktır. Bir sonraki adım kişiyi aramaya döndürür.' },
    { id: 'search-to-find', audience: 'adult', do: 'Bilgi TextField ile alınıyor.', dont: 'Bilgi arama alanıyla alınıyor.', why: 'Büyüteç "burada bul" der. Kişi yazınca sonuç bekler, kaydedildiğini anlamaz.' },
    { id: 'calm-loading', do: 'Bekleme alanın içinde, küçük bir patiyle.', dont: 'Her harfte bütün liste yerine büyük pati geliyor.', why: 'Kısa aramada ekran göz kırpar. Eski sonuçlar yenisi gelene kadar yerinde kalmalı.' },
  ],
  behavior: [
    { topic: 'Boş hâl', text: '`resultCount` sıfırsa `emptyMessage` alanın altında yazar ve okunur. Alan boşsa hiçbir şey yazmaz.' },
    { topic: 'Ararken', text: 'İlk bir saniye büyüteç kalır. Daha uzun sürerse yerine pati gelir ve "Searching…" söylenir.' },
    { topic: 'Türkçe harfler', text: 'Süzmek için `searchItems` kullanın. "canak" yazan "Çanakkale"yi, "istanbul" yazan "İstanbul"u bulur.' },
    { topic: 'Uzun yazı', text: 'Tek satırda kalır, yazdıkça kayar. Silme butonu hep görünür.' },
    { topic: 'Klavyedeki Ara tuşu', text: '`onSubmit` ile gelen iş yapılır. Yazdıkça sonuç geliyorsa vermek gerekmez.' },
    { topic: 'Dar kap', text: 'Kabının genişliğini doldurur. Büyüteç ve silme butonu yerinde kalır, yazıya kalan yer daralır.' },
    { topic: 'Hata hâli', text: 'Alanın hata hâli yoktur, çünkü arama yanlış olmaz. Liste gelemezse nedeni sonuçların yerinde yazar.' },
  ],
  motion: {
    story: 'Filled',
    moments: [
      { when: 'Yazı gelince', what: 'Sil butonu küçükten büyüyüp yerine oturur.', tokens: ['motion.place', 'motion.fade'] },
      { when: 'Yazı kalmayınca', what: 'Sil butonu küçülür ve solar. Yazılan yer kıpırdamaz.', tokens: ['motion.close'] },
      { when: 'Sil butonuna basınca', what: '2 px iner, altında yumuşak bir zemin belirir.', tokens: ['motion.press-in', 'motion.press-out', 'motion.trace'] },
    ],
  },
  writing: {
    rules: ['Etiket "Search" ile başlar, aranan şeyle biter.', 'Yer tutucu örnek verir, kuralı anlatmaz.', 'Boş sonuç cümlesi önce durumu, sonra adımı söyler.'],
    examples: [
      { audience: 'child', good: 'Search words', bad: 'Search' },
      { audience: 'child', good: 'No match. Try a shorter word.', bad: 'Oops! Nothing here!' },
      { audience: 'adult', good: 'No match. Try the first three letters.', bad: 'No results found' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Alana, doluysa ardından silme butonuna gelir.' },
      { keys: 'Esc', does: 'Yazıyı siler. Alan bir pencerenin içindeyse pencere ancak ikinci Esc ile kapanır.' },
      { keys: 'Enter', does: '`onSubmit` verildiyse aratır.' },
    ],
    says: ['Search words, search field', 'Clear search, button', '2 results', 'No match. Try a shorter word.'],
    notes: ['`resultCount` verilmezse ekran okuyucu listenin değiştiğini bilmez. Liste her değiştiğinde verin.', 'Tarayıcı ve klavye aranan adı düzeltmez.'],
  },
  related: ['TextField', 'Combobox', 'ListItem', 'EmptyState'],
} satisfies ComponentDoc;
