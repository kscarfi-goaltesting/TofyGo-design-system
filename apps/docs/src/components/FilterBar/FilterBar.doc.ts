import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Uzun listenin üstünde durur, seçileni hemen uygular ve kalan sayıyı yazar.',
  when: ['Listede yirmiden çok kayıt varsa ve kişi bir bölümünü arıyorsa.', 'Kayıtlar iki ya da üç ayrı yönden ayrılıyorsa: sınıf, beceri, hafta.'],
  whenNot: [
    { text: 'Kişi aradığının adını biliyorsa', use: 'SearchField' },
    { text: 'Tek ayrım varsa ve üç dört değeri varsa', use: 'SegmentedControl' },
    { text: 'Seçim bir formun parçasıysa', use: 'MultiSelect' },
    { text: 'Satırlar yalnızca sıralanacaksa: başlığa basılır', use: 'Table' },
  ],
  anatomy: {
    story: 'Selected',
    width: 1024,
    parts: [
      { name: 'Süzgeç', selector: '.ds-filter-bar__filter:first-child .ds-filter-bar__box', text: 'Seçim yokken yalnızca adını yazar.' },
      { name: 'Seçili süzgeç', selector: '.ds-filter-bar__filter[data-chosen] .ds-filter-bar__box', text: 'Adını ve ilk seçimi yazar, kenarı ve zemini değişir. Kalanlar sayıyla durur.' },
      { name: 'Kalan sonuç', selector: '.ds-filter-bar__result', text: 'Listede kaç kaydın kaldığı.' },
      { name: 'Hepsini temizle', selector: '.ds-filter-bar__clear .ds-button', text: 'İlk seçimle gelir, seçim kalmayınca gider.' },
    ],
  },
  rules: [
    { id: 'say-what-is-left', audience: 'adult', do: 'Kalan sayı süzgeçlerin yanında yazıyor.', dont: 'Seçimden sonra ne kaldığı yazmıyor.', why: 'Kişi seçimin işe yaradığını listeyi saymadan görür. Ekran okuyucu da bu sözü söyler.' },
    { id: 'few-filters', audience: 'adult', wide: true, do: 'En çok kullanılan üç süzgeç.', dont: 'Her sütun için bir süzgeç, iki satır buton.', why: 'Çok süzgeç arasında doğru olanı bulmak, listede aramaktan uzun sürer.' },
    { id: 'plain-names', audience: 'adult', wide: true, do: 'Süzgecin adı tek sözcük.', dont: 'Ad bir cümle: "Select a class".', why: 'Seçim adın yanına yazılır. Uzun adda seçime yer kalmaz ve seçilen kesilir.' },
  ],
  behavior: [
    { topic: 'Uygulama', text: 'Her seçim hemen uygulanır. "Uygula" butonu yoktur; yanlış seçim aynı yerden geri alınır.' },
    { topic: 'Tek ve çok seçim', text: '`multiple` verilen süzgeçte liste açık kalır, birden çok satır seçilir. Tek seçimde liste kapanır; seçili satıra yeniden basmak seçimi kaldırır.' },
    { topic: 'Uzun liste', text: 'On ikiden çok seçenekte listenin üstünde arama durur.' },
    { topic: 'Dar kap', text: 'Kap 600 pikselden darsa süzgeçler tek butona iner: "Filters: 2". Hepsi aynı panelde, başlıklarının altında durur.' },
    { topic: 'Uzun metin', text: 'Seçilenin adı 320 pikselden sonra kısalır, sayı görünür kalır. Tam adı listede yazar ve okunur. Liste, butonu dar olsa da en az 240 pikseldir: kelime bölünmez.' },
    { topic: 'Çok süzgeç', text: 'Geniş kapta da iki satırı aşacaksa tek butona iner.' },
    { topic: 'Boş hâl', text: 'Kayıt kalmazsa listenin yerine ne yapılacağını yazan bir cümle koy. Süzgeçler yerinde kalır.' },
    { topic: 'Hata hâli', text: 'Kendisinin hatası yoktur. Liste yüklenemediyse listenin yerinde `ErrorState` durur, seçim silinmez.' },
  ],
  motion: {
    story: 'OnReports',
    moments: [
      { when: 'Süzgece basılır', what: 'Buton hafif iner, zemini koyulaşır; okun ucu döner.', tokens: ['motion.press-in', 'motion.press-out', 'motion.open'] },
      { when: 'Liste açılır', what: 'Butonun altından büyür, aynı yere döner.', tokens: ['motion.open', 'motion.close'] },
      { when: 'İlk seçim yapılır', what: '"Clear all" yerinde belirir. Yeri baştan ayrıldığı için liste kaymaz.', tokens: ['motion.fade'] },
    ],
  },
  writing: {
    rules: ['Süzgecin adı tek sözcüktür: Class, Skill, Week.', 'Sonuç sayıyla başlar ve neyin sayıldığını söyler.', 'Boş sonuçta ne yapılacağı yazılır.'],
    examples: [
      { audience: 'adult', good: '4 reports', bad: 'Showing 4 of 12 results' },
      { audience: 'adult', good: 'Skill', bad: 'Please select a skill' },
      { audience: 'adult', good: 'No report has all of these. Take one filter out.', bad: 'No results found.' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Süzgeçleri, sonra "Clear all" butonunu gezer.' },
      { keys: 'Enter ya da Boşluk', does: 'Listeyi açar. Listede satırı seçer ya da bırakır.' },
      { keys: 'Ok tuşları', does: 'Listede satırlar arasında gezer.' },
      { keys: 'Esc', does: 'Listeyi kapatır, odak süzgecin butonuna döner.' },
    ],
    says: ['Filter reports, group', 'Skill: Reading, 1 more, button', '4 reports'],
    notes: [
      'Seçimden sonra değişen sonuç bir kez söylenir. Uygulama sonucu başka bir nedenle değiştirirse susar.',
      '"Clear all" basılınca odak ilk süzgece geçer ve "All filters are clear." söylenir.',
      'Seçili süzgeç renkten başka seçilenin adıyla da ayrılır.',
    ],
  },
  related: ['MultiSelect', 'SearchField', 'Table', 'Chip', 'SegmentedControl'],
} satisfies ComponentDoc;
