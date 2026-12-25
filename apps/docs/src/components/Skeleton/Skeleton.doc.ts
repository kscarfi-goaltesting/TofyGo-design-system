import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'İçerik gelene kadar yerini tutan, kıpırdamayan açık lila biçim.',
  when: ['Sayfanın düzeni belliyse ve yalnızca bilgisi bekleniyorsa.', 'İçerik gelince satırların yer değiştirmesi istenmiyorsa.'],
  whenNot: [
    { text: 'Bütün ekran yükleniyorsa', use: 'LoadingState' },
    { text: 'Beklenen şey butona basınca başladıysa: butonun kendi `loading` hâli vardır', use: 'Button' },
    { text: 'Ne kadarının bittiği biliniyorsa', use: 'ProgressBar' },
    { text: 'Hiç içerik yoksa', use: 'EmptyState' },
  ],
  anatomy: {
    story: 'Rows',
    parts: [
      { name: 'Blok', selector: '.ds-skeleton__block', text: 'Görselin, işaretin ya da butonun yeri. Köşesi gelecek parçanınkiyle aynıdır.' },
      { name: 'Satır', selector: '.ds-skeleton__line', text: 'Yazının yeri. Boyu yazının satır yüksekliği kadardır.' },
    ],
  },
  rules: [
    { id: 'same-shape', do: 'Biçim gelecek içeriğe benziyor.', dont: 'Yerine büyük bir kutu konmuş.', why: 'İçerik gelince satırlar kayarsa çocuk yanlış yere dokunur.' },
    { id: 'one-label', audience: 'adult', do: 'Ekranda bir tanesi "Loading reports" diyor.', dont: 'Her parça ayrı ayrı "Loading" diyor.', why: 'Ekran okuyucu aynı sözü altı kez okur ve sıra asıl içeriğe gelmez.' },
    { id: 'known', audience: 'adult', do: 'Bilinen başlık hemen görünüyor.', dont: 'Başlık da gri çizgi olmuş.', why: 'Uygulamanın zaten bildiği yazı bekletilmez. Çocuk doğru yerde olduğunu ilk anda görür.' },
  ],
  behavior: [
    { topic: 'Kısa bekleme', text: 'İçerik bir saniyeden önce gelirse ekran okuyucu hiç konuşmaz.' },
    { topic: 'Büyük yazı', text: 'Telefonun yazı ayarı büyükse satırların yeri de büyür.' },
    { topic: 'Parlama', text: 'Yoktur. Kayan ışık dikkat dağıtır ve beklemeyi uzun gösterir.' },
    { topic: 'Dar kap', text: 'Kabını doldurur, satırlar kapla birlikte kısalır.' },
    { topic: 'Uzun metin', text: 'Yoktur: yazı taşımaz. `count` gelecek satır sayısına göre verilir.' },
    { topic: 'Boş hâl', text: 'İçerik boş gelirse kalkar ve yerine `EmptyState` konur.' },
    { topic: 'Hata hâli', text: 'İçerik gelemezse kalkar ve yerine `Alert` konur. Sonsuza kadar beklemez, bunu uygulama yapar.' },
  ],
  motion: {
    story: 'Arriving',
    moments: [
      { when: 'Bekleme bir saniyeyi geçince', what: 'Yer tutucu yavaşça solup geri gelir: ekran donmamıştır. Üstünden parlama geçmez.', tokens: ['motion.loading', 'skeleton.breath'] },
      { when: 'İçerik gelince', what: 'İçerik yerinde görünür, hiçbir satır kaymaz. Web’de yer tutucu onun üstünden solar.', tokens: ['motion.close'] },
      { when: 'Azaltılmış harekette', what: 'Nefes almaz, sabit durur.', tokens: [] },
    ],
  },
  writing: {
    rules: ['`label` neyin geldiğini söyler, "Please wait" demez.'],
    examples: [
      { audience: 'child', good: 'Loading your words', bad: 'Please wait...' },
      { audience: 'adult', good: 'Loading reports', bad: 'Fetching data' },
    ],
  },
  accessibility: {
    keyboard: [],
    says: ['Loading reports'],
    notes: ['`label` verilmeyen parçalar ekran okuyucudan gizlidir.', 'İçerik gelince odak yerinde kalır, sayfa başa dönmez.'],
  },
  related: ['LoadingState', 'Spinner', 'ProgressBar', 'EmptyState'],
} satisfies ComponentDoc;
