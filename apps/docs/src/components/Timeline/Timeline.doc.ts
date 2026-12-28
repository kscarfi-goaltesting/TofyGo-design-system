import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Olanları gün gün, en yenisi başta anlatan yol.',
  when: ['Bir çocuğun ya da sınıfın geçmişi okunacaksa: ders, damga, rapor.', 'Bir kayda ne zaman ne yapıldığı anlatılacaksa: kuruldu, değişti, silindi.', 'Haftaların nasıl geçeceği anlatılacaksa: “Week 1”, “Week 2”.'],
  whenNot: [
    { text: 'Yapılacak adımlar gösterilecekse', use: 'Stepper' },
    { text: 'Satıra basılıp ayrıntısına gidilecekse', use: 'ActivityRow' },
    { text: 'Olaylar sütun sütun karşılaştırılacaksa', use: 'Table' },
    { text: 'Tek bir an yazılacaksa', use: 'Timestamp' },
  ],
  anatomy: {
    story: 'Default',
    parts: [
      { name: 'Gün başlığı', selector: '.ds-timeline__day', text: 'Aynı günün olaylarını toplar. Yazıyla verilen zamanda yoktur.' },
      { name: 'Nokta', selector: '.ds-notice__icon', text: 'Olayın ikonu. İkon yoksa küçük bir nokta. Bağı bir sonraki olaya iner, son olayda biter.' },
      { name: 'Başlık', selector: '.ds-timeline__title', text: 'Ne olduğu, kısa ve bitmiş bir cümle.' },
      { name: 'Saat', selector: '.ds-timeline__time', text: 'Bir `Timestamp`. Üzerine gelince tam tarih görünür.' },
      { name: 'Açıklama', selector: '.ds-timeline__body > .ds-text', text: 'İsteğe bağlı bir satır: sonuç ya da neden.' },
    ],
  },
  rules: [
    { id: 'what-happened', do: 'Başlık olanı söylüyor.', dont: 'Başlık olayın türünü söylüyor.', why: 'Göz yalnızca başlıkları tarar. “Update” yazan üç satır hiçbir şey anlatmaz.' },
    { id: 'newest-first', do: 'En yenisi en üstte.', dont: 'En eskisi en üstte.', why: 'Okuyan son olanı arar. Liste uzadıkça son olay ekranın dışında kalır.' },
    { id: 'one-tone', do: 'Yalnızca dikkat isteyen olay renkli.', dont: 'Her olay renkli.', why: 'Hepsi renkliyse hiçbiri öne çıkmaz. Ton, bakılması gereken olayı gösterir.' },
    { id: 'not-steps', do: 'Yapılacaklar Stepper ile duruyor.', dont: 'Yapılacaklar Timeline ile duruyor.', why: 'Timeline olanı anlatır. Yapılacak işin nerede kaldığını Stepper gösterir.' },
  ],
  behavior: [
    { topic: 'Sıra', text: 'Olaylar verilen sırayla çizilir, en yenisi başta verilir. Aynı günün olayları tek başlık altında toplanır.' },
    { topic: 'Gün başlığı', text: 'Yakın gün “Today” ve “Yesterday”, bu yılın günü “Tuesday, Dec 22” yazar. Başka yılın günü tam tarihtir.' },
    { topic: 'Yazıyla verilen zaman', text: '`at` bir an değilse olduğu gibi yazılır: “Week 1”. Yalnızca gün verilirse (`2026-12-22`) saat yazmaz.' },
    { topic: 'Ton', text: 'Tonun kendi ikonu vardır, `icon` verilirse o çizilir. Ekran okuyucu tonu kelimeyle söyler. `danger` yalnızca yetişkindedir.' },
    { topic: 'İkonsuz', text: 'Hiçbir olayda ikon ve ton yoksa yol daralır, noktalar kenara yaslanır.' },
    { topic: 'Boy', text: '`md` sayfanın kendi listesidir. `sm` küçük kart ve yan sütun içindir, olaylar sık durur.' },
    { topic: 'Dar kap', text: '`md` boyda saat başlığın altına iner. `sm` boyda yanında kalır, başlığın en uzun kelimesi sığmazsa iner.' },
    { topic: 'Uzun metin', text: 'Başlık ve açıklama alt satıra iner, kesilmez. Saat ilk satırın hizasında kalır.' },
    { topic: 'Boş hâl', text: 'İlk olaydan önce yolun başında tek bir nokta ve `empty` cümlesi durur.' },
    { topic: 'Hata hâli', text: 'Yoktur: olaylar yüklenemediyse yerine `Alert` konur. Okunamayan zamanın yeri boş kalır, geliştirme sürümünde uyarı çıkar.' },
    { topic: 'Çok olay', text: 'Verilen her olay çizilir. Geçmiş uzunsa uygulama son olayları verir, eskisini bir butonla ekler.' },
    { topic: 'Sunucuda çizim', text: 'Sunucu okuyanın gününü bilmez, evrensel saatle çizer. Sayfa açılınca günler ve saatler okuyanınkine geçer.' },
  ],
  motion: {
    story: 'Live',
    moments: [
      { when: 'Yeni olay gelince', what: 'Üstten inip yerine oturur.', tokens: ['motion.place', 'motion.fade'] },
      { when: 'Yer açılırken', what: 'Aşağıdaki olaylar kayar, zıplamaz.', tokens: ['motion.slide'] },
      { when: 'Azaltılmış harekette', what: 'Yeni olay yerinde belirir, hiçbir satır kaymaz.', tokens: ['motion.reduced'] },
    ],
  },
  writing: {
    rules: ['Başlık olanı söyler ve en çok altı kelimedir.', 'Başlığa gün ve saat yazılmaz, onları bileşen yazar.', 'Açıklama sonucu ya da nedeni söyler, başlığı tekrar etmez.', 'Olmayan ders olay sayılmaz: “No lesson today” yazılmaz.'],
    examples: [{ audience: 'adult', good: 'London stamp earned', bad: 'Achievement unlocked!' }],
  },
  accessibility: {
    keyboard: [{ keys: 'Tab', does: 'Durmaz. Olaylara basılmaz, yalnızca okunur.' }],
    says: ['Deniz this week, list, 3 items', 'Today, list, 2 items', 'Done: London stamp earned, 08:40, Ten words, all said out loud.'],
    notes: ['Her gün kendi listesidir, adı gün başlığıdır.', 'Yol ve noktalar okunmaz. Ton kelimeyle, zaman yazıyla söylenir.', 'Yeni gelen olay duyurulmaz. Okuyanın beklediği bir sonuçsa uygulama `Toast` gösterir.'],
  },
  related: ['Timestamp', 'Stepper', 'ActivityRow', 'VisitedDays'],
} satisfies ComponentDoc;
