import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Bir anı okuyanın saatine göre yazar ve kendisi tazeler.',
  when: ['Son dersin, raporun ya da bildirimin zamanı için.', 'Bir adın yanında: "Report sent: 12 minutes ago".', 'Tabloda ve listede "ne kadar yeni" sorusuna cevap vermek için.'],
  whenNot: [
    { text: 'Olanlar sırasıyla anlatılacaksa', use: 'Timeline' },
    { text: 'Gün seçilecekse', use: 'DatePicker' },
    { text: 'Çocuğun geldiği günler gösterilecekse', use: 'VisitedDays' },
  ],
  anatomy: {
    story: 'Default',
    parts: [{ name: 'Yazı', selector: '.ds-timestamp', text: 'Tek satır söz ya da tarih. Üzerine gelince tam tarih görünür.' }],
  },
  rules: [
    { id: 'near-in-words', do: 'Yakın an sözle yazılıyor.', dont: 'Her an rakamla yazılıyor.', why: 'Ebeveyn "ne kadar oldu" diye bakar. Söz cevabı verir, tarih hesap yaptırır.' },
    { id: 'exact', do: 'Ödeme günü tam tarihle yazılıyor.', dont: 'Ödeme günü göreli yazılıyor.', why: 'Kesin gün önemliyse söz yetmez: "Tomorrow" yarın okununca başka günü söyler.' },
    { id: 'one-way', do: 'Bir listede bütün anlar aynı düzende.', dont: 'Her satır başka düzende.', why: 'Göz satırları karşılaştırır. Düzen değişince önce düzen okunur, sonra zaman.' },
    { id: 'words-around', do: 'Yanında ne olduğu yazıyor.', dont: 'Zaman tek başına duruyor.', why: '"12 minutes ago" ne olduğunu söylemez. Olayın adı yanında durur.' },
  ],
  behavior: [
    { topic: 'Göreli yazı', text: 'İlk dakika “Just now”, ilk saat “12 minutes ago” yazar. Sonra “Today, 09:05” ve “Yesterday, 17:40” gelir.' },
    { topic: 'Uzak an', text: 'Bu yılın günü saatiyle yazılır: “Sep 3, 17:40”. Başka yılın gününde yalnızca tarih durur.' },
    { topic: 'Tazelenme', text: 'Göreli yazı dakikada bir yenilenir. Bütün anlar tek saati paylaşır. Sayfa arkadayken saat durur, dönünce yazı hemen yenilenir.' },
    { topic: 'Saat dilimi', text: 'An, okuyanın bulunduğu yerin saatiyle yazılır. ISO metninde saat dilimi bulunmalıdır: `2026-12-24T14:40:00Z`.' },
    { topic: 'Sunucuda çizim', text: 'Sunucu okuyanın saatini bilmez. Orada gün, saat istenirse `14:40 UTC` yazılır. Sayfa açılınca okuyanın saatine geçer.' },
    { topic: 'Boy ve renk', text: '`size` verilmezse çevresindeki yazının boyunu, `tone` verilmezse rengini alır. Başka bir `Text` içinde ikisi de verilmez.' },
    { topic: 'Dar kap', text: 'Yazı kelime arasından alt satıra iner, kesilmez.' },
    { topic: 'Uzun yazı', text: 'En uzunu tam tarihtir. O da alt satıra iner.' },
    { topic: 'Boş hâl', text: 'Yoktur: an bilinmiyorsa bileşen çizilmez, yerine “No lesson yet” gibi bir söz yazılır.' },
    { topic: 'Hata hâli', text: 'Okunamayan değerin yeri boş kalır, “Invalid Date” yazmaz. Geliştirme sürümünde uyarı çıkar.' },
  ],
  motion: { moments: [] },
  writing: {
    rules: ['Söz bileşenden gelir, uygulama yalnızca olayın adını yazar.', 'Olayın adından sonra iki nokta konur ve söz büyük harfle başlar. Cümlenin ortasında `lowercase` verilir.', 'Saat her dilde 24 saatlik düzendedir.', 'Kalan süre yazılmaz: zaman burada geçmişi anlatır, acele ettirmez.'],
    examples: [{ audience: 'adult', good: 'Deniz had a lesson yesterday, 17:40', bad: 'Deniz had a lesson Yesterday, 17:40' }],
  },
  accessibility: {
    keyboard: [],
    says: ['12 minutes ago', 'December 24, 2026, 17:40'],
    notes: ['Görünen yazı okunur, tam tarih açıklamasıdır. Bazı okuyucular açıklamayı kendiliğinden söylemez.', 'Kesin an önemliyse açıklamaya bırakılmaz, `format="full"` ile yazılır.', 'Yazı tazelenince ekran okuyucu haber vermez.'],
  },
  related: ['Timeline', 'Text', 'DescriptionList', 'ActivityRow'],
} satisfies ComponentDoc;
