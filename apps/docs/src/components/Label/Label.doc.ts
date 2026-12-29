import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Kendi kurduğunuz alanın adını yazar ve hazır alanların etiketiyle aynı görünür.',
  when: ['Sistemde hazırı olmayan bir kontrol kurduysanız: rozet seçici, imza kutusu.', 'Kontrolün adı ekranda görünecekse ve hazır alanlarla aynı hizada duracaksa.'],
  whenNot: [
    { text: 'Alan hazırsa: etiketi zaten içindedir', use: 'TextField' },
    { text: 'Birkaç alanın ortak adı yazılacaksa', use: 'Fieldset' },
    { text: 'Sayfanın bir bölümü adlandırılacaksa', use: 'Heading' },
  ],
  anatomy: {
    story: 'Optional',
    parts: [
      { name: 'Ad', selector: '.ds-label', text: 'Hep görünür. Kontrol dolunca da yerinde kalır.' },
      { name: 'Söz', selector: '.ds-field__optional', text: '`optional` verilince gelir, ekranın dilindedir.' },
    ],
  },
  rules: [
    { id: 'name-stays', do: 'Kontrolün adı üstünde yazıyor.', dont: 'Kartların ne için olduğu yazmıyor.', why: 'Çizimler neyin seçildiğini söylemez. Kişi adı arar, bulamazsa tahmin eder.' },
    { id: 'word-not-star', do: 'Boş kalabilen alan bunu kelimeyle söylüyor.', dont: 'Zorunlu alan yıldızla işaretli.', why: 'Yıldızın ne demek olduğunu herkes bilmez. Kelimeyi çocuk da ekran okuyucu da okur.' },
    { id: 'short-name', do: 'Ad iki kelime, ayrıntı `HintText` içinde.', dont: 'Bütün kural etikete yazılmış.', why: 'Ekran okuyucu adı her dönüşte yeniden söyler. Uzun ad kontrolü bekletir.' },
  ],
  behavior: [
    { topic: 'Bağ', text: 'Tek kontrol `htmlFor` ile bağlanır, etikete basınca odaklanır. Birkaç parçalı kontrolün kökü adını `aria-labelledby` ile alır.' },
    { topic: 'Aralık', text: 'Parçanın dış boşluğu yoktur. `Stack gap="xs"` onu kontrolden hazır alandaki kadar ayırır.' },
    { topic: 'Dar kap', text: 'Kabıyla birlikte daralır, yazısı küçülmez.' },
    { topic: 'Uzun metin', text: 'Alt satıra iner, kesilmez. "optional" sözü adın son kelimesinin ardından gelir.' },
    { topic: 'Boş hâl', text: 'Yoktur: adı olmayan alan kurulmaz.' },
    { topic: 'Hata hâli', text: 'Yoktur: hata adı boyamaz. Sonucu kontrolün altındaki `FieldMessage` söyler.' },
  ],
  motion: { moments: [] },
  writing: {
    rules: ['Ad bir isimdir, cümle ya da emir değildir.', 'Sonuna iki nokta ya da yıldız konmaz.'],
    examples: [
      { audience: 'child', good: 'Your badge', bad: 'Please select a badge *' },
      { audience: 'adult', good: 'Class badge', bad: 'Class badge:' },
    ],
  },
  accessibility: {
    keyboard: [],
    says: ['Class badge, group. Leaf, toggle button, pressed'],
    notes: [
      'Web’de `htmlFor` verilirse gerçek bir `label`, verilmezse yalnızca adı taşıyan yazıdır. Bir şeye bağlı olmayan `label` çizilmez.',
      'Android `aria-labelledby` ile gösterilen adı okur. iOS bu bağı bilmez: kontrolün köküne aynı adı `aria-label` ile de verin.',
    ],
  },
  related: ['HintText', 'FieldMessage', 'Fieldset', 'TextField'],
} satisfies ComponentDoc;
