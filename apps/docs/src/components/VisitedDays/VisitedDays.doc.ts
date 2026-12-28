import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Bu haftanın yedi gününü damgalarla, bugüne kadarki toplam günü yazıyla gösterir.',
  when: ['Pasaportun ya da ana ekranın üstünde.', 'Gün bitince o günün damgası gösterilirken.', 'Ebeveyn haftanın kaç gününde ders yapıldığını görecekse.'],
  whenNot: [
    { text: 'Tarih seçtirilecekse', use: 'Calendar' },
    { text: 'Şehrin ilerlemesi gösterilecekse', use: 'SkillProgress' },
    { text: 'Toplanan ödül gösterilecekse', use: 'InkCounter' },
  ],
  anatomy: {
    story: 'Today',
    parts: [
      { name: 'Toplam', selector: '.ds-visited-days__total', text: 'Yolda geçen gün sayısı. Arada boşluk olması sayıyı değiştirmez.' },
      { name: 'Gün', selector: '.ds-visited-days__stamp', text: 'Gelinen gün dolu bir damgadır ve tik taşır, öbür günler soluktur. Pazartesiyle başlar.' },
      { name: 'Bugün', selector: '[data-today]', text: 'Adı kalındır. Damgası basılana kadar kesik çizgiyle bekler.' },
    ],
  },
  rules: [
    { id: 'total', do: 'Toplam gün yazılır.', dont: '"3 day streak" yazıyor.', why: 'Zincir bir gün atlayınca sıfırlanır. Hastalanan çocuk emeğini kaybetmemeli.' },
    { id: 'quiet-gap', do: 'Gelinmeyen gün soluk kalır.', dont: 'Altında "You missed Tuesday" yazıyor.', why: 'Boş gün bir hata değildir. Çocuğa hatırlatılmaz, ebeveyne de şikâyet edilmez.' },
    { id: 'first-task', do: 'Bugünün damgası ilk görev bitince basılır.', dont: 'Bugün gelinmiş ama damgası günün sonunu bekliyor.', why: 'Kısa bir gün de gündür. Çocuk geldiği anda karşılığını görür.' },
  ],
  behavior: [
    { topic: 'Hafta', text: 'Pazartesiden pazara yedi gün. Yeni haftada damgalar baştan başlar, toplam kalır.' },
    { topic: 'Toplam verilmezse', text: '`days` içindeki farklı günler sayılır.' },
    { topic: 'Dar kap', text: 'Yedi yer birlikte daralır, adlar birbirine değmez. Çok büyük yazıda hafta iki satıra iner: dört gün, üç gün.' },
    { topic: 'Boş hâl', text: 'Hiç gün yokken “Ready for day one.” yazar.' },
    { topic: 'Uzun metin', text: 'Toplam cümlesi alt satıra iner. Gün adları birkaç harftir, bölünmez.' },
    { topic: 'Hata hâli', text: 'Yoktur: gelinmeyen gün boş kalır, eksik diye işaretlenmez. Seri ve ceza yoktur.' },
  ],
  motion: {
    story: 'Today',
    moments: [{ when: 'Günün ilk görevi bitince', what: 'Bugünün damgası büyükten iner ve kesik çizginin üstüne basılır. Öbür günler kıpırdamaz.', tokens: ['motion.place', 'motion.fade'] }],
  },
  writing: {
    rules: ['"Streak", "chain" ve "missed" yazılmaz.', 'Sayı toplam gündür.'],
    examples: [
      { audience: 'child', good: '23 days on the road', bad: 'Don’t break your streak!' },
      { audience: 'adult', good: '3 days this week', bad: 'Missed 4 days' },
    ],
  },
  accessibility: {
    keyboard: [],
    says: ['23 days on the road', 'This week, list, 7 items', 'Monday, paw print', 'Tuesday', 'Thursday, today, paw print'],
    notes: ['Gelinmeyen günde yalnızca günün adı okunur.', 'İz renkle birlikte koyulukla da ayrılır, gri tonda okunur.'],
  },
  related: ['DayDone', 'PassportPage', 'InkCounter', 'ReportBars'],
} satisfies ComponentDoc;
