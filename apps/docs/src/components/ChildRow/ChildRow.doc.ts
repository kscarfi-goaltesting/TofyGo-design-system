import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Listede bir çocuğun satırı: adı ve son yaptığı iş.',
  when: ['Öğretmenin sınıf listesinde.', 'Ebeveynin birden çok çocuğu varken hangisine bakacağını seçerken.'],
  whenNot: [
    { text: 'Satır bir çocuğu değil, yapılan bir işi anlatıyorsa', use: 'ActivityRow' },
    { text: 'Çocuk kendi hesabını seçiyorsa', use: 'Card' },
    { text: 'Birkaç kişi yalnızca küçük işaretleriyle gösteriliyorsa', use: 'AvatarGroup' },
  ],
  anatomy: {
    story: 'Default',
    parts: [
      { name: 'İşaret', selector: '.ds-avatar', text: 'Şehir damgası, nesne ya da adın baş harfi. Fotoğraf yoktur.' },
      { name: 'Ad', selector: '.ds-list-item__title', text: 'Ebeveynin ya da öğretmenin yazdığı ad.' },
      { name: 'Son iş', selector: '.ds-list-item__description', text: 'Ne yaptı ve ne zaman.' },
      { name: 'Ok', selector: '.ds-list-item__arrow', text: 'Satır bir sayfaya gidiyorsa kendiliğinden gelir.' },
    ],
  },
  rules: [
    { id: 'last-work', do: 'Son yaptığı iş yazıyor.', dont: 'Puanı ve sırası yazıyor.', why: 'Sıra numarası sınıftaki çoğu çocuğa geride olduğunu söyler. Son iş ise konuşulacak bir şeydir.' },
    { id: 'no-absence', do: 'Sırada ne olduğu yazıyor.', dont: 'Kaç gündür gelmediği yazıyor.', why: 'Gelmediği günü saymak suçlar. Öğretmenin işine yarayan, çocuğun nereden devam edeceğidir.' },
    { id: 'calm-avatar', do: 'Şehir damgası var.', dont: 'Çocuğun baş harfi uyarı işaretiyle değişmiş.', why: 'İşaret çocuğu tanıtır. Uyarıya dönerse listede kimin sorunlu olduğu okunur.' },
  ],
  behavior: [
    { topic: 'Boy', text: '`sm` sık listelerdedir, işareti küçüktür. `md` ve `lg` aynı işareti kullanır, araları açılır. Verilmezse kitle belirler.' },
    { topic: 'Sıra', text: 'Satırlar alfabeyle dizilir. Puana göre dizen bir ayar yoktur.' },
    { topic: 'Uzun metin', text: 'Ad ve son iş alt satıra iner, kesilmez.' },
    { topic: 'Seçim', text: '`selected` verilen satır seçilebilir. Seçili olan zemin, çerçeve ve onay işaretiyle ayrılır.' },
    { topic: 'Bağlantı', text: 'Web\'de `href` verilince satır bağlantı olur, yeni sekmede de açılır. iOS ve Android\'de `onPress` kullanılır.' },
    { topic: 'Dar kap', text: 'Satır kabını doldurur. İşaret ezilmez, ad kalan yere sarılır.' },
    { topic: 'Boş hâl', text: 'Henüz iş yapmamış çocukta `activity` bunu söyler: “Ready to start”. Çocuk yoksa listeye `EmptyState` konur.' },
    { topic: 'Hata hâli', text: 'Yoktur: satır çocuğu eksik ya da geride diye işaretlemez.' },
  ],
  motion: {
    story: 'Selectable',
    moments: [
      { when: 'Basınca', what: 'Satırın arkasında bir ton belirir, bırakınca yavaşça silinir. Satır yerinden oynamaz.', tokens: ['motion.press-in', 'motion.trace'] },
      { when: 'Seçilince', what: 'Çerçeve ve onay işareti belirir.', tokens: ['motion.fade', 'motion.check'] },
    ],
  },
  writing: {
    rules: ['Son iş geçmiş zamanla yazılır ve günüyle biter.', 'Puan, sıra, yüzde ve gelinmeyen gün yazılmaz.'],
    examples: [
      { audience: 'adult', good: 'Finished London, yesterday', bad: '3rd place, 320 points' },
      { audience: 'adult', good: 'Next: speaking in Istanbul', bad: 'Not active for 6 days' },
    ],
  },
  accessibility: {
    keyboard: [{ keys: 'Tab', does: 'Sıradaki satıra gelir. Yalnızca okunan satırı atlar.' }, { keys: 'Enter, Boşluk', does: 'Basar. Bağlantı olan satırda yalnızca Enter.' }],
    says: ['Class 4B, list, 3 items', 'Deniz Finished London, yesterday, button'],
    notes: ['İşaret süstür: adı satırda yazdığı için ikinci kez okunmaz.', 'Satırları `List` içine koyun ve listeye `label` verin.'],
  },
  related: ['ListItem', 'ActivityRow', 'Avatar', 'ReportCard'],
} satisfies ComponentDoc;
