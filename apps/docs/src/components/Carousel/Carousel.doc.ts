import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Aynı türden birkaç kartı yana dizer; parmakla ya da butonla tek tek gezilir.',
  when: ['Aynı türden kartların bakılması isteğe bağlıdır: şehirler, evde yapılabilecekler.', 'Kart, dar ekranda yan yana sığmayacak kadar büyüktür.'],
  whenNot: [
    { text: 'Kartların hepsi görülmek zorundaysa', use: 'Grid' },
    { text: 'Yetişkin uzun bir listede gezecekse', use: 'Pagination' },
    { text: 'Ders içindeki sorular arasında', use: 'LessonProgress' },
    { text: 'Şehirler sırayla açılacaksa', use: 'JourneyMap' },
  ],
  anatomy: {
    story: 'Default',
    width: 360,
    parts: [
      { name: 'Öndeki kart', selector: '.ds-carousel__slide:not([inert])', text: 'Dokunulan ve okunan kart. Geniş kapta birden çoktur.' },
      { name: 'Sıradakinin ucu', selector: '.ds-carousel__slide[inert]', text: 'Devamı olduğunu gösterir. Dokunulmaz, okunmaz.' },
      { name: 'Önceki ve sonraki', selector: '.ds-carousel__controls .ds-icon-button', text: 'Kaydıramayan herkes bunlarla gezer.' },
      { name: 'Noktalar', selector: '.ds-carousel__dots', text: 'Kaç durak olduğu ve nerede durulduğu. Buton değildir.' },
    ],
  },
  rules: [
    { id: 'no-hidden-task', do: 'Günün işi kaydırmanın dışında, altta.', dont: 'Dersi başlatan buton ikinci kartta saklı.', why: 'Çocuk kaydırmadığı kartı hiç görmeyebilir. Ana iş hep görünür yerde durur.' },
    { id: 'same-kind', do: 'Bütün kartlar şehir.', dont: 'Şehir, ayar ve kelime yan yana.', why: 'Aynı türden kartlarda sıradakinin ne olacağı bilinir, gezmek bir iş olmaz.' },
    { id: 'few-in-grid', do: 'İki kart birlikte görünüyor.', dont: 'İki kart için kaydırma kurulmuş.', why: 'İki kart ekrana zaten sığar. Biri saklanınca seçenek yarıya iner.' },
  ],
  behavior: [
    { topic: 'İlerleme', text: 'Kendiliğinden ilerlemez. Son kartta durur, başa sarmaz.' },
    { topic: 'Dar kap', text: 'Bir kart ve sıradakinin 40 px’lik ucu görünür. Ekranı boydan boya dolduran sıra kenar boşluğunda değil ekranın kenarında kesilir.' },
    { topic: 'Geniş kap', text: 'Kart en çok 320 px olur, sığdığı kadarı yan yana durur. Kesilen kartın en az yarısı görünür. Hepsi 240 px’le sığıyorsa hepsi açılır, butonlar kalkar.' },
    { topic: 'Çok kart', text: 'Sekizden çok durakta noktalar yerine "3 / 12" yazar.' },
    { topic: 'Değer', text: '`onChange` kart durunca bir kez gelir, geçerken önünden geçilenler söylenmez.' },
    { topic: 'Ses', text: 'Butonlar dokunma sesi verir, kaydırma sessizdir.' },
    { topic: 'Uzun metin', text: 'Kart içindeki yazıyla uzar. Yazısı kısa olan da en uzununun boyunu alır, sıranın altı düz durur.' },
    { topic: 'Boş hâl', text: 'Yoktur: gösterilecek kart yoksa sıra konmaz. Tek kartta butonlar görünmez.' },
    { topic: 'Hata hâli', text: 'Kendi hata hâli yoktur. Gelemeyen görsel yerine kartın içindeki `Image` alt metni yazar.' },
  ],
  motion: {
    story: 'Default',
    moments: [
      { when: 'Parmak kaydırırken', what: 'Kart parmağı izler, bırakınca en yakın durağa oturur.', tokens: ['motion.open'] },
      { when: 'Durak değişince', what: 'Bulunulan nokta genişler, öbürleri iki yana açılıp yer verir. Aralık hep aynıdır.', tokens: ['motion.open', 'motion.fade'] },
      { when: 'Azaltılmış harekette', what: 'Buton kartı kaydırmadan yerine koyar.', tokens: ['motion.reduced'] },
    ],
  },
  writing: {
    rules: ['Ad, neyin dizisi olduğunu söyler.', 'Her kartın `label` değeri kartın kendi başlığıdır.'],
    examples: [
      { audience: 'child', good: 'Cities', bad: 'Swipe to see more cities!' },
      { audience: 'adult', good: 'At home', bad: 'Slider 1' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Kayan alana, öndeki karta, sonra butonlara gelir. Görünmeyen karta girmez.' },
      { keys: 'Sol ve sağ ok', does: 'Odak kayan alandayken kartı kaydırır.' },
      { keys: 'Enter ya da Boşluk', does: 'Önceki ya da sonraki karta geçer.' },
    ],
    says: ['Cities, carousel', 'Istanbul, 1 of 5, slide', 'London, 2 of 5'],
    notes: ['Butonla geçilen kart duyurulur.', 'Son durakta sonraki butonu kapanır ama yerinde kalır, odak kaybolmaz.'],
  },
  related: ['Grid', 'Pagination', 'JourneyMap', 'ScrollArea', 'Card'],
} satisfies ComponentDoc;
