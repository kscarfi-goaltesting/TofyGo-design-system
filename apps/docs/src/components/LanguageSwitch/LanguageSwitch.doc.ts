import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Arayüzün dilini değiştirir; üç dile kadar hepsi görünür, fazlası listededir.',
  when: ['Uygulama birden çok dilde açılıyorsa.', 'Ayarlarda ya da giriş ekranında.', 'Yetişkin ekranında.'],
  whenNot: [
    { text: 'Öğrenilen dil seçilecekse', use: 'RadioGroup' },
    { text: 'Uzun bir metnin yalnızca bir parçası başka dildeyse', use: 'Text' },
    { text: 'Tema değişecekse', use: 'ThemeSwitch' },
  ],
  anatomy: {
    story: 'Default',
    parts: [
      { name: 'Etiket', selector: '.ds-field__label', text: 'Verilmezse "Language" yazar.' },
      { name: 'Dil', selector: '.ds-segmented-control__segment', text: 'Dilin adı, kendi dilinde.' },
      { name: 'Seçili zemin', selector: '.ds-segmented-control__ground', text: 'Şu an kullanılan dil.' },
    ],
  },
  rules: [
    { id: 'own-name', do: 'Türkçe’nin adı Türkçe yazıyor.', dont: 'Türkçe’nin adı İngilizce yazıyor.', why: 'Yanlış dilde açan kişi yalnızca kendi dilini okur. Adı kendi dilinde görünce bulur.' },
    { id: 'no-flags', do: 'Dilin adı yazıyor.', dont: 'Dilin yerine bayrak duruyor.', why: 'Bayrak ülkeyi anlatır, dili değil. Bir dil çok ülkede konuşulur, okuyucu da bayrağı adıyla okur.' },
    { id: 'app-language', do: 'Uygulamanın dili seçiliyor.', dont: 'Öğrenilen dil aynı parçayla seçiliyor.', why: 'İkisi karışırsa ebeveyn arayüzü çocuğun öğrendiği dile çevirir ve geri dönemez.' },
    { id: 'show-two', do: 'İki dil yan yana.', dont: 'İki dil listenin arkasında.', why: 'Dilini arayan kişi listeyi açacak kadar okuyamayabilir. Adını görmesi yeter.' },
  ],
  behavior: [
    { topic: 'Biçim', text: '`shape="pill"` tam yuvarlak uçludur, varsayılan `rounded` yumuşak köşelidir. Liste olarak açıldığında da aynıdır.' },
    { topic: 'Kaç dil', text: 'İki ve üç dil SegmentedControl, dört ve fazlası Select olur. Karar kendiliğinden verilir.' },
    { topic: 'Değer', text: 'Seçimi saklamaz ve uygulamanın dilini kendi değiştirmez. Kodu alıp AppProvider’a `locale` olarak siz verirsiniz.' },
    { topic: 'Çocuk ekranı', text: 'Çocuk ekranında ParentGate’in arkasında durur.' },
    { topic: 'Dar kap', text: 'İki ya da üç dil yan yana sığmazsa alt alta iner. Yazı kesilmez.' },
    { topic: 'Uzun metin', text: 'Dilin kendi adı yazılır ve kısadır. Uzun ad alt satıra iner.' },
    { topic: 'Boş hâl', text: 'Yoktur: bir dil her zaman seçilidir. Tek dil varsa bileşen konmaz.' },
    { topic: 'Hata hâli', text: 'Yoktur: görünen her dil geçerlidir. Dil dosyası gelemezse uygulama eski dilde kalır.' },
  ],
  motion: {
    story: 'Default',
    moments: [
      { when: 'Dil değişince', what: 'Zemin seçilen dilin altına kayar.', tokens: ['motion.slide'] },
      { when: 'Liste açılınca', what: 'Select ile aynıdır.', tokens: ['motion.open', 'motion.fade'] },
    ],
  },
  writing: {
    rules: ['Adın ilk harfi büyüktür: "Türkçe", "Español".', 'Etiket "Language" kalır; yanlış dilde açılmışsa da tanınır.'],
    examples: [
      { audience: 'adult', good: 'Türkçe', bad: 'Turkish (TR)' },
      { audience: 'adult', good: 'App language', bad: 'Change your language here' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Seçili dile gelir. Hepsi tek Tab durağıdır.' },
      { keys: 'Ok tuşları', does: 'Yandaki dili seçer.' },
      { keys: 'Enter, Boşluk ya da aşağı ok', does: 'Dört ve üstünde listeyi açar.' },
    ],
    says: ['Language, English, radio button, 1 of 2, selected', 'Language, English, pop-up button'],
    notes: ['Dil değişince sayfanın dili de değişmelidir: AppProvider `lang` değerini kendisi yazar.'],
  },
  related: ['ThemeSwitch', 'SegmentedControl', 'Select', 'ParentGate'],
} satisfies ComponentDoc;
