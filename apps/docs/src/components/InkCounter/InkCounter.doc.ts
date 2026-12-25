import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Çocuğun görevlerden topladığı mürekkep damlalarını sayar.',
  when: ['Ana ekranın ya da pasaportun üstünde toplam mürekkep görünecekse.', 'Biten görev yeni damlalar kazandırınca.'],
  whenNot: [
    { text: 'Gelinen günler sayılacaksa', use: 'VisitedDays' },
    { text: 'Bir görevin sonucu gösterilecekse', use: 'TaskStars' },
    { text: 'Bildirim sayısı gösterilecekse', use: 'Indicator' },
  ],
  anatomy: {
    story: 'Default',
    parts: [
      { name: 'Damla', selector: '.ds-ink-counter__drop', text: 'Mürekkep ikonu. Yeni damla gelince sayacın üstüne düşer.' },
      { name: 'Sayı', selector: '.ds-ink-counter__value', text: 'Toplam. Yalnızca artar.' },
    ],
  },
  rules: [
    { id: 'only-up', do: 'Sayaç yalnızca toplamı gösterir.', dont: 'Yanlış cevapta "2 drops gone" yazıyor.', why: 'Kazanılan geri alınırsa çocuk denemekten çekinir.' },
    { id: 'no-price', do: 'Mürekkep tek başına durur.', dont: 'Yanında "Buy" butonu var.', why: 'Mürekkep para değildir. Satın alma yalnızca ebeveynin ekranındadır.' },
    { id: 'calm', do: 'Ekranda tek sayaç var.', dont: 'Mürekkep, yıldız ve gün sayısı yan yana dizilmiş.', why: 'Üç sayı birden çocuğa ne yapacağını değil ne biriktirdiğini söyler.' },
  ],
  behavior: [
    { topic: 'Hata hâli', text: 'Uygulama daha küçük bir sayı verirse ekrandaki sayı değişmez, geliştirici uyarılır.' },
    { topic: 'Uzun metin', text: 'Büyük sayı dilin düzeninde yazılır: 1,240 ya da 1.240. Kutusu sayıyla uzar.' },
    { topic: 'Art arda artış', text: 'Sayı her seferinde değişir ama ekran okuyucu 600 ms bekleyip tek cümle söyler.' },
    { topic: 'Dar kap', text: 'Sayı bölünmez ve küçülmez, kutu dar satırda ezilmez.' },
    { topic: 'Boş hâl', text: 'Hiç damla yokken 0 yazar, sayaç yerinde durur.' },
  ],
  motion: {
    story: 'Growing',
    moments: [
      { when: 'Sayı artınca', what: 'Damla yukarıdan düşer, yayılır ve toparlanır. Mürekkep sesi gelir.', tokens: ['motion.icon', 'scale.lifted'] },
      { when: 'Aynı anda', what: 'Eski sayı yukarı kayıp söner, yenisi alttan yerine gelir. Sayaç hiç boş kalmaz.', tokens: ['motion.place', 'motion.fade'] },
    ],
  },
  writing: {
    rules: ['Yanına "score" ya da "points" yazılmaz, adı "ink"tir.', 'Kazanım cümlesi kısa ve sayısı bellidir.'],
    examples: [
      { audience: 'child', good: '3 more ink drops.', bad: 'You earned 3 points!!!' },
      { audience: 'adult', good: '24 ink drops this week', bad: 'Score: 24' },
    ],
  },
  accessibility: {
    keyboard: [],
    says: ['24 ink drops', '3 more ink drops. 27 in all.'],
    notes: ['Ekran açıldığındaki sayı duyurulmaz, yalnızca artış duyurulur.'],
  },
  related: ['TaskStars', 'VisitedDays', 'Celebration'],
} satisfies ComponentDoc;
