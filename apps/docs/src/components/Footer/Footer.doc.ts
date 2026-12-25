import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Tanıtım sayfasının ve ayarların sonu: bağlantı öbekleri, hak satırı ve markanın izi.',
  when: ['Web sayfasının en altında bir kez.', 'Uygulamada ayarların sonunda: hukuk metinleri ve sürüm.', 'Dil ve tema seçiminin sayfada başka yeri yoksa burada durur.'],
  whenNot: [
    { text: 'Uygulamanın ana ekranları arasında geçmek için', use: 'NavigationBar' },
    { text: 'Ekranın altındaki ana buton için', use: 'ActionBar' },
    { text: 'Çocuğun ekranında. Çocuk dışarı çıkan bağlantı görmez', use: 'ParentGate' },
  ],
  anatomy: {
    story: 'WithSettings',
    parts: [
      { name: 'Logo', selector: '.ds-footer__logo', text: 'Tek renktir, `logo` ile gelir. Geniş kapta yan sütunun üstündedir.' },
      { name: 'Öbek', selector: '.ds-footer__group', text: 'Başlığı ve bağlantıları. Ekran okuyucuda adıyla bir gezinme bölgesidir.' },
      { name: 'Ek parça', selector: '.ds-footer__extra', text: '`LanguageSwitch`, `ThemeSwitch`. İsteğe bağlı.' },
      { name: 'Hak satırı', selector: '.ds-footer__legal', text: 'Yıl ve sürüm. En küçük yazıdır, izin üstüne binmez.' },
    ],
  },
  rules: [
    { id: 'say-where', audience: 'adult', do: 'Bağlantılar gittikleri yeri söylüyor.', dont: '"Click here" ve "More" yazıyor.', why: 'Ekran okuyucu bağlantıları tek tek listeler. "More" orada hiçbir şey söylemez.' },
    { id: 'group-them', audience: 'adult', do: 'İki başlık, altında ikişer bağlantı.', dont: 'Altı bağlantı tek başlığın altında.', why: 'Kişi önce kendine ait başlığı bulur, sonra bağlantıyı. Başlıksız listenin tamamını okur.' },
    { id: 'no-main-button', audience: 'adult', do: 'Hak satırının yanında dil seçimi var.', dont: 'Hak satırının yanında ana buton var.', why: 'Ekranda tek ana buton olur ve o içeriğin yanındadır. Buraya inen kişi bilgi arar.' },
  ],
  behavior: [
    { topic: 'Dar kap', text: 'Öbekler alt alta iner. İz sağ alt köşeden taşar, hak satırı yanında durur.' },
    { topic: 'Orta kap', text: 'Öbekler iki sütundur, geniş yazıda teke iner. Bir sütun en az 200 px kalır.' },
    { topic: 'Geniş kap', text: '840 px ve üstünde logo ile iz yan sütuna geçer. İçerik 1280 px genişlikte durur, zemin kenara gider.' },
    { topic: 'Uzun metin', text: 'Bağlantı ve başlık alt satıra iner. Hak satırı izin yanına sığmazsa üstüne çıkar.' },
    { topic: 'Boş hâl', text: 'Verilmeyen parçanın yeri kalmaz. Yalnızca hak satırı verilirse logo ve iz onunla durur.' },
    { topic: 'Hata hâli', text: 'Yoktur: bu alan yalnızca bağlantı taşır. Açılmayan sayfayı gidilen ekran anlatır.' },
    { topic: 'Amblemsiz marka', text: 'İz çizilmez, ona ayrılan yer de kalmaz. Logo da yoksa öbekler bütün eni alır.' },
  ],
  motion: { moments: [] },
  writing: {
    rules: ['Öbeğin başlığı kime ait olduğunu söyler: "For parents".', 'Bağlantı en çok üç kelime. Fiil gerekmez.', 'Hak satırında yıl ve sürüm durur, tanıtım cümlesi durmaz.'],
    examples: [
      { audience: 'adult', good: 'Privacy notice', bad: 'Click here to read our privacy notice' },
      { audience: 'adult', good: '© 2026. Version 1.4', bad: 'Made with love for curious minds' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Bağlantıları öbek öbek gezer, sonra ek parçaya geçer.' },
      { keys: 'Enter', does: 'Bağlantıyı açar.' },
    ],
    says: ['For parents, navigation', 'For parents, heading level 2', 'Privacy notice, link', 'Source code (opens in a new tab), link'],
    notes: ['Web\'de `footer` öğesidir: ekran okuyucu "content information" der.', 'İz süstür, okunmaz. Zorunlu renk modunda çizilmez.', 'Bağlantının dokunma alanı 48 px, iki bağlantının arası 8 pikseldir.'],
  },
  related: ['NavigationBar', 'PageHeader', 'Link', 'LanguageSwitch', 'ThemeSwitch'],
} satisfies ComponentDoc;
