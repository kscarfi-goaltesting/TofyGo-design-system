import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Yazarak eklenen kısa etiketler, yalnızca yetişkin ekranında.',
  when: ['Kişi birkaç kısa şey yazacaksa: konu, öğrenci adı, e-posta.', 'Liste önceden belli değilse ya da yalnızca öneri ise.', 'Bir listeyi yapıştırıp ayırmak işe yarayacaksa.'],
  whenNot: [
    { text: 'Seçenekler belli ve kısaysa', use: 'CheckboxGroup' },
    { text: 'Listeden tek şey seçilecekse', use: 'Combobox' },
    { text: 'Uzun bir cümle yazılacaksa', use: 'Textarea' },
    { text: 'Etiketler süzgeçse', use: 'Chip' },
  ],
  anatomy: {
    story: 'Filled',
    parts: [
      { name: 'Etiket', selector: '.ds-field__label', text: 'Ne yazılacağı. Hep görünür.' },
      { name: 'İpucu', selector: '.ds-field__description', text: 'Enter ile eklendiğini söyler. Kendi açıklaman varsa yerini ona bırakır, okuyucu yine duyar.' },
      { name: 'Eklenen', selector: '.ds-tag-input__tag', text: 'Yazılanın eklenmiş hâli.' },
      { name: 'Kaldır', selector: '.ds-tag-input__remove', text: 'Yalnızca o etiketi kaldırır.' },
      { name: 'Alan', selector: '.ds-field__control', text: 'Sıradaki etiket burada yazılır.' },
    ],
  },
  rules: [
    { id: 'short-tags', do: 'Etiketler bir iki kelime.', dont: 'Etiketler cümle uzunluğunda.', why: 'Etiketler göz atarak okunur. Uzun etiket satırı doldurur ve hangisinin nerede bittiği anlaşılmaz.' },
    { id: 'known-list', do: 'Belli günler işaretleniyor.', dont: 'Belli günler elle yazılıyor.', why: 'Yazmak yavaştır ve aynı gün iki türlü yazılabilir. Seçenek belliyse kişi onu görüp seçmeli.' },
    { id: 'say-limit', do: 'En çok kaç etiket olduğu baştan yazıyor.', dont: 'Sınır ancak aşınca öğreniliyor.', why: 'Kişi hangilerini yazacağını sınırı bilerek seçer. Sonradan öğrenirse baştan düşünür.' },
    { id: 'many-only', do: 'Tek değer için TextField.', dont: 'Tek değer için etiket alanı.', why: 'Etiket kutusu birden çok şey beklendiğini söyler. Tek ad yazan kişi eksik bıraktığını sanır.' },
  ],
  behavior: [
    { topic: 'Ekleme', text: 'Enter, virgül, noktalı virgül ve yeni satır etiketi bitirir. Alandan çıkınca yarım kalan yazı da eklenir.' },
    { topic: 'Yapıştırma', text: 'Virgülle ya da satırla ayrılmış liste tek seferde ayrı etiketler olur.' },
    { topic: 'Hata hâli', text: 'Aynı etiket eklenmez, nedeni alanın altında yazar. Büyük küçük harf ve Türkçe harf farkı sayılmaz.' },
    { topic: 'Sınır', text: '`max` dolunca yazılan silinmez. Yapıştırılan listeden sığmayanların hepsi alanda bekler.' },
    { topic: 'Öneri', text: 'Web’de alanın altında bir listedir. Native’de sayfanın içinde en çok dört satırdır; klavye kapanmaz.' },
    { topic: 'Dar kap', text: 'Sığmayan etiket alt satıra iner. Kutu alta doğru uzar, etiket kesilmez. Yazılacak yer ancak alana gelince açılır, altta boş satır durmaz.' },
    { topic: 'Uzun metin', text: 'Kabından uzun etiket kendi içinde alt satıra iner.' },
    { topic: 'Boş hâl', text: 'Etiket yokken `placeholder` ve altında “Press Enter after each one.” görünür.' },
  ],
  motion: {
    story: 'Filled',
    moments: [
      { when: 'Etiket eklenince ya da geri gelince', what: 'Yerine küçükten büyüyüp oturur. Sonrakiler ona yer açar.', tokens: ['motion.place', 'motion.fade'] },
      { when: 'Etiket kaldırılınca', what: 'Küçülür ve solar. Boşalan satır kayarak kapanır.', tokens: ['motion.close', 'motion.slide'] },
      { when: 'Etiketler yer değiştirince', what: 'Aynı satırda kalan etiket yeni yerine kayar, satır değiştiren yeni yerinde belirir. Hızlı eklemede hareket yarıda kesilir, zıplamaz.', tokens: ['motion.slide', 'motion.fade'] },
      { when: 'Öneri çıkınca', what: 'Web’de liste alandan büyüyerek açılır.', tokens: ['motion.open', 'motion.fade'] },
    ],
  },
  writing: {
    rules: ['Etiket çoğuldur: "Subjects".', 'Yer tutucu tek bir şeyi söyler: "Type a subject".', 'Sınır varsa açıklamada yazar.'],
    examples: [
      { audience: 'adult', good: 'Type a subject', bad: 'Add tags…' },
      { audience: 'adult', good: 'Up to three subjects.', bad: 'Max: 3' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Enter ya da virgül', does: 'Yazılanı ekler.' },
      { keys: 'Aşağı ok', does: 'Önerilerde gezer. Enter işaretli öneriyi ekler.' },
      { keys: 'Geri', does: 'Alan boşken son etiketi kaldırır. Basılı tutmak yalnızca yazıyı siler.' },
      { keys: 'Shift+Tab', does: 'Etiketlere geçer. Hepsi tek Tab durağıdır.' },
      { keys: 'Sol ve sağ ok', does: 'Etiketlerde gezer.' },
      { keys: 'Delete ya da Geri', does: 'Odaktaki etiketi kaldırır, odak yanındakine geçer.' },
    ],
    says: ['Subjects, edit text, Press Enter after each one.', 'Added: Animals', 'Removed: Animals', 'Already on the list: Animals'],
    notes: ['Son etiket kaldırılınca odak yazılan alana döner.', 'Web’de `name` verilirse her etiket ayrı değer olarak gönderilir.'],
  },
  related: ['Chip', 'Combobox', 'CheckboxGroup', 'TextField'],
} satisfies ComponentDoc;
