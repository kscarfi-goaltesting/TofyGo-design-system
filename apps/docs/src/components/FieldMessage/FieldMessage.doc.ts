import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Kendi kurduğunuz alanın altında sonucu ikon ve tek cümleyle söyler.',
  when: ['Sistemde hazırı olmayan bir kontrolün cevabı denetleniyorsa.', 'Sonucun yanında ne yapılacağı da yazılacaksa.'],
  whenNot: [
    { text: 'Alan hazırsa: `status` ve `message` aynı işi yapar', use: 'TextField' },
    { text: 'Doldurmadan önce bilinmesi gereken yazılacaksa', use: 'HintText' },
    { text: 'Formun üstünde bütün hatalar sayılacaksa', use: 'ErrorSummary' },
    { text: 'Haber bir alana değil sayfaya aitse', use: 'Alert' },
  ],
  anatomy: {
    story: 'Danger',
    parts: [
      { name: 'İkon', selector: '.ds-field-message .ds-status-icon', text: 'Sonucun biçimi: onay, işaret ya da ünlem. Uzun cümlede ilk satırda kalır.' },
      { name: 'Cümle', selector: '.ds-field-message .ds-field__words', text: 'Ne yapılacağını söyler. Rengi okunmasa da anlamı kalır.' },
    ],
  },
  rules: [
    { id: 'says-next-step', audience: 'adult', do: 'Ne yapılacağını söylüyor.', dont: 'Yalnızca bir şeyin yanlış olduğunu söylüyor.', why: 'Kişi hatayı görünce ne yapacağını arar. Suçlayan cümle bir adım vermez.' },
    { id: 'under-control', audience: 'adult', do: 'Cümle kendi kontrolünün altında.', dont: 'Cümle iki alanın ortasında, uzakta.', why: 'Büyütülmüş ekranda uzaktaki cümle görünmez. Hangi alanın hatası olduğu da belli olmaz.' },
    { id: 'child-not-yet', audience: 'child', do: 'Çocuğun alanında sarı `not-yet`.', dont: 'Çocuğun alanında kırmızı `danger`.', why: 'Kırmızı çocuğa ceza gibi gelir. Sarı ikon ve kısa cümle bir deneme daha ister.' },
  ],
  behavior: [
    { topic: 'Bağ', text: 'Kontrol onu `aria-describedby` ile gösterir: odak kontrole dönünce cümle yeniden okunur.' },
    { topic: 'Sonuç', text: '`danger` yetişkinin, `not-yet` çocuğun alanındadır. `correct` ikisinde de aynıdır. `status` verilmezse cümle ikonsuz durur.' },
    { topic: 'Ne zaman kalkar', text: 'Alan düzelince cümleyi hemen kaldırın. Yazarken yeni hata göstermeyin: kişi daha bitirmemiştir.' },
    { topic: 'Aralık', text: 'Dizinin son parçasıdır, kontrolle arasını dizi verir. Hazır alandaki aralık `Stack gap="xs"` ile gelir. Boşken yer açmaz.' },
    { topic: 'Dar kap', text: 'Kabıyla birlikte daralır, ikon cümlenin önünde kalır.' },
    { topic: 'Uzun metin', text: 'Cümle alt satıra iner, ikon ilk satırda durur. Bir cümleyi geçmez.' },
    { topic: 'Boş hâl', text: 'Bir şey görünmez. Web’de duyuru kutusu sayfada durur, o yüzden parçayı koşula bağlamadan hep çizin.' },
    { topic: 'Hata hâli', text: 'Kendisi hata cümlesidir. Yazılan değer silinmez, seçim geri alınmaz.' },
  ],
  motion: {
    story: 'Checking',
    moments: [
      { when: 'Cümle gelir', what: 'Yeri kayarak açılır, cümle kontrolün altından iner, ikonu küçükten bir kez oturur.', tokens: ['motion.slide', 'motion.place', 'motion.fade'] },
      { when: 'Cümle değişir', what: 'Eskisi hemen kalkar, yenisi iner: iki yazı üst üste okunmaz.', tokens: ['motion.place', 'motion.fade'] },
      { when: 'Alan düzelir', what: 'Geldiği yoldan döner, yeri kayarak kapanır. Altındaki buton parmağın altından kaçmaz.', tokens: ['motion.close', 'motion.slide'] },
    ],
  },
  writing: {
    rules: ['Ne yapılacağını söyler.', 'Kişiyi suçlamaz, ünlem kullanmaz.', 'Çocuğa "Not yet" ile başlar.'],
    examples: [
      { audience: 'child', good: 'Not yet. Pick one badge first.', bad: 'Error! You forgot to pick a badge!' },
      { audience: 'adult', good: 'Pick one badge.', bad: 'Invalid selection.' },
    ],
  },
  accessibility: {
    keyboard: [],
    says: ['Pick one badge.'],
    notes: [
      'Web’de sürekli duran bir `status` bölgesidir: cümle gelince okunur, odak yerinden kalkmaz.',
      'Native’de cümle gelince ekran okuyucuya söylenir. Ekranla birlikte gelen cümle ayrıca söylenmez, sırası gelince okunur.',
      'Native’de `aria-describedby` yoktur. Aynı cümleyi kontrolün köküne `accessibilityHint` ile verin.',
    ],
  },
  related: ['Label', 'HintText', 'ErrorSummary', 'TextField', 'Alert'],
} satisfies ComponentDoc;
