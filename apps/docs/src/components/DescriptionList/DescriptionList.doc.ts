import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Bir kaydın bilgilerini ad ve değer çiftleri olarak dizer.',
  when: ['Profil, sınıf ya da plan bilgisini okutmak için.', 'Form gönderilmeden önce yazılanları bir kez göstermek için.'],
  whenNot: [
    { text: 'Aynı bilgi birçok kayıt için yan yana karşılaştırılacaksa', use: 'Table' },
    { text: 'Değerler burada değiştirilecekse', use: 'TextField' },
    { text: 'Satıra dokununca başka sayfa açılacaksa', use: 'ListItem' },
  ],
  anatomy: {
    story: 'Default',
    parts: [
      { name: 'Ad', selector: '.tg-description-list dt', text: 'Kısa ve sakin. Değerin ne olduğunu söyler.' },
      { name: 'Değer', selector: '.tg-description-list dd', text: 'Yazı, etiket ya da bağlantı olabilir.' },
    ],
  },
  rules: [
    { id: 'empty', do: 'Boş değerin yerinde "Not added yet" yazıyor.', dont: 'Değerin yeri boş ya da tire.', why: 'Boşluk hata mı, yükleniyor mu, yok mu anlaşılmaz. Yazı ne olduğunu söyler.' },
    { id: 'short-term', do: 'Ad bir iki kelime.', dont: 'Ad bir cümle.', why: 'Göz önce adların sütununu tarar. Uzun ad taramayı okumaya çevirir.' },
    { id: 'order', do: 'En çok aranan bilgi üstte.', dont: 'Bilgiler veritabanı sırasında.', why: 'Ebeveyn sınıfı ve öğretmeni arar, kayıt numarasını değil.' },
  ],
  behavior: [
    { topic: 'Dar kap', text: 'Kap 480 px’ten darsa ad üstte, değer altta durur.' },
    { topic: 'Uzun değer', text: 'Alt satıra iner, kesilmez. Uzun e-posta adresi harften bölünür.' },
    { topic: 'Boş hâl', text: 'Değeri olmayan satırda “Not added yet” yazar. Cümleyi `emptyText` değiştirir.' },
    { topic: 'Hata hâli', text: 'Yoktur: yalnızca okunur. Bilgi gelemezse listenin yerine `Alert` konur.' },
  ],
  motion: { moments: [] },
  writing: {
    rules: ['Ad isimdir, iki nokta konmaz.', 'Değer birimiyle yazılır: "20 minutes".'],
    examples: [{ audience: 'adult', good: 'Reminder: Weekdays at 17:30', bad: 'NOTIF_TIME: 17.30.00' }],
  },
  accessibility: {
    keyboard: [],
    says: ['Class, Class 4A', 'School, Not added yet'],
    notes: ['Ad ile değer birbirine bağlıdır. Telefonda düz yazılı satır tek durakta okunur.'],
  },
  related: ['Table', 'ListItem', 'Card'],
} satisfies ComponentDoc;
