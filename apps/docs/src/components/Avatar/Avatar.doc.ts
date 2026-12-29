import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Kişinin damga ya da daire biçimindeki küçük işareti: baş harfi, şehir damgası ya da eşyası.',
  when: ['Bir satırda ya da başlıkta kimin olduğunu göstermek için.', 'Çocuk profilini kendine göre süslesin istendiğinde: şehir, eşya ve renk seçer.'],
  whenNot: [
    { text: 'Birden çok kişi yan yana duracaksa', use: 'AvatarGroup' },
    { text: 'Kazanılan bir damga gösterilecekse', use: 'Stamp' },
    { text: 'Tofy gösterilecekse', use: 'CharacterStage' },
  ],
  anatomy: {
    story: 'Default',
    parts: [
      { name: 'Damga çerçevesi', selector: '.ds-avatar', text: 'Rengini `color` verir: markanın beş kişi renginden biri. İçindeki ince halka 48 px ve üstünde çizilir.' },
      { name: 'Baş harf', selector: '.ds-avatar__initial', text: 'Şehir ya da eşya seçilmediyse görünür.' },
    ],
  },
  rules: [
    { id: 'no-photo', do: 'Kişiyi eşyası ve rengi anlatıyor.', dont: 'Çocuğun fotoğrafı isteniyor.', why: 'Çocuğun yüzü kişisel veridir ve öğrenmesine katkısı yoktur. Fotoğraf yükleme yeri bu yüzden hiç yoktur.' },
    { id: 'name-near', do: 'Ad işaretin yanında yazıyor.', dont: 'İki kişi yalnızca renkle ayrılıyor.', why: 'Rengi ayırt edemeyen biri iki işareti aynı görür. Adı aynı harfle başlayan iki çocuk da karışır.' },
    { id: 'say-once', do: 'Ad yazıyorsa işaret susuyor: `decorative`.', dont: 'Ad iki kez okunuyor.', why: 'Ekran okuyucu "Deniz, image, Deniz" derse listenin her satırı iki kat uzar.' },
    { id: 'one-shape', do: 'Listede herkes aynı biçimde.', dont: 'Biri daire, öbürü yumuşak köşeli.', why: 'Farklı biçim bir anlam taşır sanılır: yönetici, yeni gelen. Biçimi ekran için bir kez seçin.' },
  ],
  behavior: [
    { topic: 'Biçim', text: '`rounded` pasaport damgası gibi yumuşak köşelidir ve varsayılandır. `circle` tam dairedir: şehir damgası daireyi dolduracak kadar büyür.' },
    { topic: 'Öncelik', text: 'Eşya verilirse eşya, yoksa şehir damgası, o da yoksa baş harf görünür.' },
    { topic: 'Boş hâl', text: 'Ad yazılana kadar pati izi durur ve ekran okuyucu bunu atlar.' },
    { topic: 'Damga gelirken', text: 'Yerinde baş harf bekler, damga gelince yumuşakça belirir. Boyu değişmez.' },
    { topic: 'Küçük boy', text: '32 px boyda şehir damgası seçilmez: ayrıntısı okunmaz. Harf ya da eşya kullanılır.' },
    { topic: 'Büyük yazı ayarı', text: 'Baş harf büyür, iç halkaya değmeden durur. Yanındaki ad ayar kadar büyür.' },
    { topic: 'Dar kap', text: 'Boyu sabittir, dar satırda ezilmez. Yanındaki ad alt satıra iner.' },
    { topic: 'Uzun metin', text: 'Yoktur: uzun addan da yalnızca baş harf görünür.' },
    { topic: 'Hata hâli', text: 'Damga inemezse yerinde baş harf kalır. Boş yuvarlak görünmez.' },
  ],
  motion: {
    story: 'City',
    moments: [
      { when: 'Damga resmi yüklenince', what: 'Web’de resim baş harfin yerinde belirir, zemin onunla çekilir. Native’de resim uygulamanın içindedir, beklemez.', tokens: ['motion.fade'] },
    ],
  },
  writing: {
    rules: ['Çocuğun adını ebeveyn yazar, uygulama çocuktan istemez.', 'Yalnızca ilk ad kullanılır. Soyadı yazılmaz.'],
    examples: [
      { audience: 'child', good: 'Deniz', bad: 'Student 14' },
      { audience: 'adult', good: 'Deniz', bad: 'Deniz Y. (last in class)' },
    ],
  },
  accessibility: {
    keyboard: [],
    says: ['Deniz, image'],
    notes: ['Beş kişi renginin üstündeki harf her temada en az 4,5:1 kontrasttadır.', 'Renk tek başına kişiyi anlatmaz, yanında ad bulunur.'],
  },
  related: ['AvatarGroup', 'ChildRow', 'Stamp', 'ListItem'],
} satisfies ComponentDoc;
