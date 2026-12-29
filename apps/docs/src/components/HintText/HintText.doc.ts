import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Kendi kurduğunuz alanın adı altında, doldurmadan önce bilinmesi gerekeni söyler.',
  when: ['Sistemde hazırı olmayan bir kontrol kurduysanız ve adı tek başına yetmiyorsa.', 'Seçimin nerede görüneceği ya da kimin göreceği baştan bilinmeliyse.'],
  whenNot: [
    { text: 'Alan hazırsa: `description` aynı işi yapar', use: 'TextField' },
    { text: 'Sonuç ya da hata söylenecekse', use: 'FieldMessage' },
    { text: 'Bir paragraf yazılacaksa', use: 'Text' },
  ],
  anatomy: { parts: [{ name: 'Açıklama', selector: '.ds-hint-text', text: 'Tek kısa cümle. Kontrolden önce durur ve hep görünür.' }] },
  rules: [
    { id: 'before-control', do: 'Açıklama kontrolden önce geliyor.', dont: 'Açıklama kontrolün altında.', why: 'Kişi yukarıdan aşağı okur. Alttaki koşulu, seçimini yaptıktan sonra görür.' },
    { id: 'new-information', do: 'Rozetin nerede görüneceğini söylüyor.', dont: 'Etiketin söylediğini yineliyor.', why: 'Yinelenen cümle okunmaz. Sonraki açıklamalar da okunmadan geçilir.' },
    { id: 'stays-on-error', audience: 'adult', do: 'Hata alta geliyor, açıklama yerinde.', dont: 'Açıklama silinmiş, yerine hata yazılmış.', why: 'Kişi hatayı açıklamaya bakarak düzeltir. Silinen koşulu hatırlaması beklenmez.' },
  ],
  behavior: [
    { topic: 'Bağ', text: 'Kontrol onu `aria-describedby` ile gösterir. Ekran okuyucu adı ve rolü söyledikten sonra açıklamayı okur.' },
    { topic: 'Aralık', text: 'Parçanın dış boşluğu yoktur. `Stack gap="xs"` onu addan ve kontrolden hazır alandaki kadar ayırır.' },
    { topic: 'Dar kap', text: 'Kabıyla birlikte daralır, yazısı 15 pikselin altına inmez.' },
    { topic: 'Uzun metin', text: 'Alt satıra iner, kesilmez. İki cümleyi aşan bilgi alanın dışına, `Text` ile yazılır.' },
    { topic: 'Boş hâl', text: 'Yoktur: söyleyecek bir şey yoksa parça konmaz.' },
    { topic: 'Hata hâli', text: 'Rengi değişmez, yerinden kalkmaz. Hatayı kontrolün altındaki `FieldMessage` söyler.' },
  ],
  motion: { moments: [] },
  writing: {
    rules: ['Doldurmadan önce bilinmesi gereken tek şeyi söyler.', 'Etiketi yinelemez.', '"Please" ile başlamaz.'],
    examples: [
      { audience: 'child', good: 'It stands next to your name.', bad: 'Here you can select the badge that is displayed on your profile.' },
      { audience: 'adult', good: 'It stands next to the class name.', bad: 'Please select a class badge.' },
    ],
  },
  accessibility: {
    keyboard: [],
    says: ['Class badge, group, It stands next to the class name.'],
    notes: ['Web’de gerçek bir paragraftır.', 'Native’de `aria-describedby` yoktur. Aynı cümleyi kontrolün köküne `accessibilityHint` ile verin; vermezseniz okuyucu yazıyı sırası gelince okur.'],
  },
  related: ['Label', 'FieldMessage', 'TextField', 'Text'],
} satisfies ComponentDoc;
