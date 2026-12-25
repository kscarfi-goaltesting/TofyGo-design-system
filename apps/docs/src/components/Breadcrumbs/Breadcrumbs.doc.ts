import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Yetişkin ekranında bulunulan sayfanın yolu ve üst sayfalara dönüş.',
  when: ['Sayfa en az iki düzey derindedir: raporlar, sınıf, çocuk.', 'Öğretmen aynı sınıfın öbür çocuklarına sık döner.', 'Sayfaya bir e-postadan gelinmiş olabilir.'],
  whenNot: [
    { text: 'Tek üst sayfa varsa', use: 'PageHeader' },
    { text: 'Adımlar sırayla yapılıyorsa', use: 'Stepper' },
    { text: 'Çocuk ekranında. Çocuk geri butonunu kullanır', use: 'PageHeader' },
  ],
  anatomy: {
    parts: [
      { name: 'Üst sayfa', selector: '.ds-breadcrumbs__item:nth-last-child(2) .ds-breadcrumbs__page', text: 'Dokununca o sayfaya döner.' },
      { name: 'Yol', selector: '.ds-breadcrumbs__list', text: 'Dar kapta yalnızca bir üst sayfa görünür.' },
    ],
  },
  rules: [
    { id: 'place-not-history', wide: true, do: 'Yol, sayfanın yerini gösteriyor.', dont: 'Yol, gezilen sayfaları sıralıyor.', why: 'Aynı sayfaya herkes başka yoldan gelir. Yol sayfanın yerini söylemezse kimse ona güvenmez.' },
    { id: 'same-names', wide: true, do: 'Yoldaki ad ile başlık aynı.', dont: 'Yolda "Profile", başlıkta "Deniz".', why: 'Adlar farklıysa öğretmen aynı sayfada olup olmadığını anlamak için durur.' },
    { id: 'not-for-one-level', wide: true, do: 'Tek üst sayfada yalnızca geri butonu.', dont: 'Hem yol hem geri butonu.', why: 'İkisi de aynı yere götürür. Biri boşuna yer kaplar.' },
  ],
  behavior: [
    { topic: 'Dar kap', text: 'Kap 600 pikselden darsa yalnızca bir üst sayfa görünür, başında geri oku vardır.' },
    { topic: 'Uzun yol', text: 'Dörtten çok sayfada ilk sayfa ve son iki sayfa kalır. Üç noktaya basınca hepsi açılır.' },
    { topic: 'Uzun ad', text: 'Kesilmez, alt satıra iner.' },
    { topic: 'İki platformun farkı', text: 'iOS ve Android’de her zaman bir üst sayfaya dönen tek başlıktır. Üstte sayfa yoksa çizilmez.' },
    { topic: 'Adres', text: 'Web’de `href` verilen sayfa gerçek bağlantıdır. İkisi de verilmezse yalnızca yazıdır.' },
    { topic: 'Boş hâl', text: 'Tek sayfa varsa üst sayfa yoktur ve yol çizilmez.' },
    { topic: 'Hata hâli', text: 'Yoktur: yol yalnızca gösterir. Silinmiş bir üst sayfa listeden çıkarılır.' },
  ],
  motion: {
    moments: [
      { when: 'Bağlantıya basınca', what: 'Link ile aynı: yazının arkasında bir ton belirir, bırakınca yavaşça silinir.', tokens: ['motion.press-in', 'motion.trace'] },
    ],
  },
  writing: {
    rules: ['Sayfanın başlığıyla aynı ad kullanılır.', 'Kısa tutulur: "Class 4B".'],
    examples: [{ audience: 'adult', good: 'Raporlar', bad: 'Raporlar sayfasına dön' }],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Üst sayfadan üst sayfaya geçer.' },
      { keys: 'Enter', does: 'O sayfayı açar.' },
    ],
    says: ['Where you are, navigation, list, 3 items', 'Class 4B, button', 'Deniz, current page'],
    notes: ['iOS ve Android’de nereye dönüldüğü okunur: "Back to Class 4B, button".', 'Üç nokta açılınca odak ilk açılan sayfaya geçer.', 'Aralarındaki oklar okunmaz.'],
  },
  related: ['PageHeader', 'Stepper', 'Link', 'SplitView'],
} satisfies ComponentDoc;
