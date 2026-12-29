import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Birlikte gönderilen alanları denetler, hatayı alanına götürür, kaydın sonucunu söyler.',
  when: ['Birkaç alan tek butonla gönderilecekse.', 'Hangi alanın düzeltileceği gönderince gösterilecekse.', 'Kayıt sunucuda sürerken ve bitince kişiye haber verilecekse.'],
  whenNot: [
    { text: 'Çocuk bir soruyu cevaplıyorsa', use: 'AnswerGroup' },
    { text: 'Seçim dokununca hemen geçerliyse', use: 'Switch' },
    { text: 'Yalnızca birbirine ait alanlar gruplanacaksa', use: 'Fieldset' },
    { text: 'Telefonda klavye butonu örtmesin diye ekran kurulacaksa: form onun içine girer', use: 'KeyboardAwareForm' },
  ],
  anatomy: {
    story: 'Danger',
    parts: [
      { name: 'Hata listesi', selector: '.ds-form > .ds-error-summary', text: 'İki ya da daha çok hatada gelir, kayıt kabul edilene kadar durur. Satırı alanına götürür.' },
      { name: 'Alanlar', selector: '.ds-form > .ds-field', text: 'Hatası olan alan kendi cümlesini altında taşır.' },
      { name: 'Sonuç cümlesi', selector: '.ds-form__foot .ds-field__said', text: 'Kayıt sürüyor, bitti ya da olmadı. Basılan butonun hemen üstündedir.' },
      { name: 'Butonlar', selector: '.ds-form__actions', text: 'Gönderen buton `submit` alır. Yanındaki vazgeçme butonu `quiet` olur.' },
    ],
  },
  rules: [
    { id: 'button-open', audience: 'adult', do: 'Buton hep basılabilir, eksik olanı form söylüyor.', dont: 'Alanlar dolana kadar buton kapalı.', why: 'Kapalı buton neyin eksik olduğunu söylemez. Kişi tek tek arar.' },
    { id: 'one-column', audience: 'adult', do: 'Alanlar alt alta, tek sütun.', dont: 'Alanlar yan yana, dar ve sıkışık.', why: 'Göz tek yolda aşağı iner. Yan yana duran alanlardan biri kolayca atlanır.' },
    { id: 'short-button', audience: 'adult', do: 'Buton ne olacağını söylüyor.', dont: 'Buton "Submit" diyor.', why: 'Kişi basmadan önce sonucu bilmek ister. "Submit" bilgisayarın sözüdür.' },
    { id: 'mark-optional', audience: 'adult', do: 'Boş bırakılabilen alan işaretli.', dont: 'Zorunlu alanlarda yıldız var.', why: 'Alanların çoğu zorunludur. Azınlığı söylemek ekranı sadeleştirir, yıldızın anlamını sormaz.' },
  ],
  behavior: [
    { topic: 'Ne zaman denetler', text: 'Gönderince. Yazarken hata göstermez; daha önce gösterdiği hata, alan düzelir düzelmez kalkar ve listedeki satırı yeşile döner.' },
    { topic: 'Odak', text: 'Tek hatada odak alana gider. Birden çok hatada listeye gider ve kaç şeyin düzeltileceği okunur.' },
    { topic: 'Alanın bağı', text: 'Alana `name` verin: hata cümlesi, sonuç rengi ve odak o adla bulunur. Adı olmayan alan da boş ya da yarım kalınca formu durdurur.' },
    { topic: 'Kendi kurduğunuz alan', text: '`useFormError(name, focus, label)` hatayı verir, odağı ve listedeki adı bağlar.' },
    { topic: 'Kayıt sürerken', text: '`onSubmit` bir Promise dönerse buton bekler ve ikinci basış kaydı yinelemez. Alanlar açık kalır, yazılan kaybolmaz.' },
    { topic: 'Kaydederken yazan söz', text: '"Saving…" yazar. İş kaydetmek değilse `savingMessage` ne yapıldığını söyler: "Sending the code…".' },
    { topic: 'Sonucu ekran söylüyorsa', text: 'Kaydedilen form katlanıyor ya da yerini başka bir ekrana bırakıyorsa `savedMessage=""` verilir. Sonucu gelen parça duyurur.' },
    { topic: 'Kapalı bölümdeki alan', text: 'Hatalı alan kapalı bir `Accordion` ya da `Collapsible` içindeyse bölüm kendiliğinden açılır, sonra alana gidilir.' },
    { topic: 'Sunucunun hatası', text: '`onSubmit` hatayı döndürebilir: `return { code: \'This code is taken.\' }`. Hata durum olarak geliyorsa `errors` verilir.' },
    { topic: 'Zorunlu alan', text: 'Web’de `required` yazılan ama boş kalan alan `validate` olmadan da bulunur. Native’de `required` yoktur, `validate` yazılır.' },
    { topic: 'Dar kap', text: 'Alanlar kabın eninde durur, butonlar sığmazsa alt alta iner.' },
    { topic: 'Uzun metin', text: 'Sonuç cümlesi alt satıra iner, butonlar aşağı kayar. Liste sayfayla birlikte kayar.' },
    { topic: 'Boş hâl', text: 'Boş form hatasız açılır. Kişi daha bir şey yapmadan kırmızı görmez.' },
    { topic: 'Hata hâli', text: 'Kaydedilemezse yazılanlar durur, buton yeniden açılır ve cümle ne yapılacağını söyler.' },
  ],
  motion: {
    story: 'Saving',
    moments: [
      { when: 'Sonuç gelir', what: 'Yeri kayarak açılır, cümle butonun üstünden iner, ikonu bir kez oturur.', tokens: ['motion.slide', 'motion.place', 'motion.fade'] },
      { when: 'Sonuç değişir', what: 'Eskisi hemen kalkar, yenisi iner.', tokens: ['motion.place', 'motion.fade'] },
      { when: 'Yeniden yazılır', what: '"Saved" sözü çekilir: ekrandaki artık kaydedilen hâl değildir.', tokens: ['motion.close'] },
    ],
  },
  writing: {
    rules: ['Buton işi adıyla söyler: kaydet, davet et, sınıfı aç.', 'Hata cümlesi ne yapılacağını söyler.', 'Kaydedilemeyince önce yazılanların durduğu söylenir.'],
    examples: [
      { audience: 'adult', good: 'Save the class', bad: 'Submit' },
      { audience: 'adult', good: 'Not saved. What you wrote is still here. Try again.', bad: 'An unexpected error occurred.' },
      { audience: 'adult', good: 'Write a name.', bad: 'This field is required!' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Alanları, sonra butonları sırayla gezer.' },
      { keys: 'Enter', does: 'Tek satırlık alanda formu gönderir. Çok satırlı alanda yeni satır açar.' },
    ],
    says: ['New class, form', '2 things to fix, group', 'Saved.'],
    notes: [
      'Formun adı `label` ile verilir. Ekran okuyucu formu bu adla listeler.',
      'Sonuç cümlesi sürekli duran bir `status` bölgesidir: gelince okunur, odak butonda kalır.',
      'Sayfa hatayla açıldıysa odak yerinden oynamaz. Sayfanın başlığına da hata olduğunu yazın.',
    ],
  },
  related: ['ErrorSummary', 'FieldMessage', 'Fieldset', 'KeyboardAwareForm', 'TextField'],
} satisfies ComponentDoc;
