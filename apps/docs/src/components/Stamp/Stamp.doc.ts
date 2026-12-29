import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Biten bir şehrin damgası ve henüz basılmamış damganın yeri.',
  when: ['Çocuk bir şehri bitirince.', 'Pasaportta, haritada ya da raporda bir şehir gösterilirken.'],
  whenNot: [
    { text: 'Damgaların tamamı gösterilecekse', use: 'PassportPage' },
    { text: 'Kazanılan damgayı çocuk basacaksa', use: 'StampPress' },
    { text: 'Şehir daha bitmediyse ve ilerleme gösterilecekse', use: 'SkillProgress' },
    { text: 'Şehrin büyük resmi gerekiyorsa', use: 'LearningImage' },
  ],
  anatomy: {
    story: 'Overview',
    parts: [
      { name: 'Damga', selector: '.ds-stamp__print', text: 'Şehrin marka çizimi. Rengi hiçbir zeminde değişmez.' },
      { name: 'Boş yer', selector: '.ds-stamp__place', text: 'Damganın biçiminde kesik çizgi. İçi boştur, damgayı bekler.' },
    ],
  },
  rules: [
    { id: 'tilt', do: 'Damga kendi açısıyla eğik durur.', dont: 'Bütün damgalar aynı açıya çevrilmiş.', why: 'Elle basılan iki damga aynı durmaz. Aynı açı onları çıkartmaya çevirir.' },
    { id: 'empty', do: 'Boş yer kesik çizgiyle bekler.', dont: 'Boş yerin altında "Missing" yazıyor.', why: 'Gidilmemiş şehir bir eksik değildir. Çocuk oraya daha gidecek.' },
    { id: 'one-new', do: 'Yalnızca yeni kazanılan damga büyük.', dont: 'Ekranda üç büyük damga yan yana.', why: 'Kutlama tek şeyi büyütür. Hepsi büyükse hangisinin yeni olduğu anlaşılmaz.' },
  ],
  behavior: [
    { topic: 'Eğim', text: 'Şehrin adından gelir, 4 ile 9 derece arasıdır. Aynı şehir her yerde aynı açıyla durur.' },
    { topic: 'Büyük boy', text: '240 px boyda baskının titrek kenarı ve yer yer eksik mürekkebi görünür.' },
    { topic: 'Mürekkep', text: '`ink` izin ne kadar dolu olduğunu söyler, 0 ile 1 arası. Az mürekkepli izde baskının dokusu görünür.' },
    { topic: 'Dar kap', text: 'Damga kabın genişliğine küçülür, oranı bozulmaz.' },
    { topic: 'Yetişkin ekranı', text: 'Damga orada da eğik durur: eğim damganın kendi biçimidir, süs hareketi değil.' },
    { topic: 'Yeniden açılınca', text: '`animated` yalnızca kazanıldığı anda verilir. Aynı şehir bir daha basılmaz.' },
    { topic: 'Çizim gelirken', text: 'Boş yer, damganın çizimi inene kadar durur: damganın yeri bir an bile boş kalmaz.' },
    { topic: 'Çizilmemiş yer', text: 'Markanın çizmediği yerde damganın biçimi durur, içinde yerin adı yazar. Kimlik ada çevrilir: `new-york`, "New York" olur.' },
    { topic: 'Uzun metin', text: 'Çizilmemiş yerin uzun adı satırlara bölünür ve küçülür. Çizimli damganın üstünde yazı durmaz; ad altına ayrı yazılır.' },
    { topic: 'Boş hâl', text: '`state="empty"` damganın yerini kesik çizgiyle gösterir.' },
    { topic: 'Hata hâli', text: 'Yoktur: basılan damga geri alınmaz, eksik damga suçlamaz.' },
  ],
  motion: {
    story: 'Pressing',
    moments: [
      { when: 'Damga kazanılınca', what: 'Damga yukarıda bekler, hızla iner ve basar. O anda ses ve titreşim gelir.', tokens: ['motion.stamp-press', 'scale.stamp'] },
      { when: 'Bastıktan sonra', what: 'Kenarından bir mürekkep halkası açılır ve söner.', tokens: ['motion.stamp-ring'] },
      { when: 'Ekrana dokununca', what: 'Damga hemen basılmış hâline geçer.', tokens: [] },
    ],
  },
  writing: {
    rules: ['Boş yer için "missing" ya da "locked" yazılmaz.', 'Kazanma cümlesi şehrin adıyla başlar.'],
    examples: [
      { audience: 'child', good: 'London is in your passport.', bad: 'You unlocked a new stamp!!' },
      { audience: 'adult', good: 'London, finished on 12 March', bad: '1 achievement earned' },
    ],
  },
  accessibility: {
    keyboard: [],
    says: ['London stamp, image', 'A space for the Tokyo stamp, image', 'London is in your passport.'],
    notes: ['Yanında şehrin adı yazıyorsa `decorative` verilir, ad iki kez okunmaz.', 'Hareketi azaltan çocukta damga 150 ms içinde belirir.'],
  },
  related: ['PassportPage', 'StampPress', 'JourneyMap', 'SkillProgress', 'Celebration'],
} satisfies ComponentDoc;
