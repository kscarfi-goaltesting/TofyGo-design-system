import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Yeni ekranı pasaport sayfası gibi yana kaydırarak getirir, eskisini gönderir.',
  when: ['Soru sorudan sonra gelirken.', 'Uygulamada bir ekrandan öbürüne geçilirken.', 'Dar ekranda yeni bir şehre gidilirken.', 'Uygulamanın ilk ekranından içeri girilirken: pasaport açılır.', 'Gün biterken: gece iner.'],
  whenNot: [
    { text: 'Aynı ekranda bölüm değişiyorsa', use: 'Tabs' },
    { text: 'Bir seçim ya da onay isteniyorsa', use: 'Sheet' },
    { text: 'Bir parça açılıp kapanıyorsa', use: 'Collapsible' },
  ],
  anatomy: {
    story: 'Default',
    parts: [{ name: 'Ekran', selector: '.ds-screen-transition__screen', text: 'Kendi zeminiyle gelen bütün sayfa. Geçişte iki tanesi yan yana durur.', frame: true }],
  },
  rules: [
    { id: 'has-heading', do: 'Her ekranın bir başlığı var.', dont: 'Ekran başlıksız geliyor.', why: 'Odak yeni ekranın ilk başlığına gider. Başlık yoksa okuyucu nerede olduğunu söyleyemez.' },
    { id: 'ready-screen', do: 'Hazır ekran geliyor.', dont: 'Dönen bir işaret kayarak geliyor.', why: 'Geçiş 280 ms sürer. Boş bir ekranı getirirse çocuk iki kez bekler. Veri önce gelir, sayfa sonra kayar.' },
    { id: 'whole-screen', do: 'Ekranın bütünü kayıyor.', dont: 'Yalnızca bir buton kayıyor.', why: 'Kayan sayfa "yeni bir yerdesin" der. Küçük parçaların kendi hareketi vardır.' },
  ],
  behavior: [
    { topic: 'Dokunma', text: 'Geçiş hiç bekletmez. Ekrana dokunulunca yeni ekran hemen yerindedir ve dokunuş ona gider. Kapakta ve gecede yeni ekran yerine oturmadan gelen dokunuş yalnızca hareketi keser, altından çıkan butona basmaz.' },
    { topic: 'Eski ekran', text: 'Gözden çıkana kadar durur, basılamaz ve okunmaz. İçindeki yazı gittiği hâliyle gider, ekran yeniden kurulmaz.' },
    { topic: 'Kaydırılmış sayfa', text: 'Yeni ekran başından başlar, eskisi görüldüğü yerden gider. Çocuk aşağı kaydırıp cevap verdiyse sıradaki sorunun başı yine görünür. Geri dönüşte eski yeri uygulamanın rotası tutar.' },
    { topic: 'Alttaki menü', text: '`NavigationBar` uygulamanındır, sayfanın değil: sayfa kayarken yerinde durur. `ActionBar` ise kendi sayfasıyla gider.' },
    { topic: 'Yön', text: '`back` geri dönüştür, sayfa öbür yana kayar.' },
    { topic: 'Yeni şehir', text: '`kind="city"` dar kapta Tofy\'yi 2,4 saniye yürütür. Sayfa ne kadar uzun olursa olsun Tofy ekranın ortasındadır. 600 px ve üstünde sayfa kayar, çünkü şehre `CityWindow` içinden girilir.' },
    { topic: 'Kapak', text: '`kind="cover"` Tofy\'nin karşılama pozunda uzattığı pasaportu büyütür ve açar, 660 ms sürer. Yeni ekran pasaportun sayfasında durur. Yalnızca uygulamanın ilk ekranında kullanılır.' },
    { topic: 'Gece', text: '`kind="night"` geceyi ekrandaki `SkillProgress` izinden büyütür, 426 ms sürer. İz yoksa damgadan, o da yoksa basılan butondan başlar. Yalnızca gün biterken kullanılır.' },
    { topic: 'Büyüyen parça', text: 'Ekran yalnızca `kind` verir, `ref` ya da ölçü yazmaz. Parçayı geçiş bulur; kaydırılıp ekranın dışında kalsa da oradan başlar.' },
    { topic: 'Başka marka', text: 'Maskotu pasaport tutmayan markada kapak, kendi amblemi olmayan markada gece oynamaz. Yeni ekran 150 ms içinde belirir.' },
    { topic: 'Öbür karakterler', text: 'Ekranda aynı anda tek Tofy vardır. Sayfa kayarken yeni ekranda da Tofy varsa eskisi hemen çekilir. Tofy yürürken iki ekrandaki de bekler, yenisi o geçince başlar.' },
    { topic: 'Boy', text: 'Bulunduğu alanı doldurur. İçindeki ekran kendi zeminini getirir.' },
    { topic: 'Dar kap', text: 'Alanı ne kadarsa sayfa o kadar kayar.' },
    { topic: 'Uzun metin', text: 'Yoktur: kendi yazısı yoktur. Metni içindeki ekran taşır.' },
    { topic: 'Boş hâl', text: 'İlk ekran hareketsiz gelir, çünkü arkasında gidecek bir ekran yoktur.' },
    { topic: 'Hata hâli', text: 'Yoktur: gelemeyen ekranın yerine uygulama `OfflineState` verir, o da aynı geçişle gelir. Bağlantı varken gelemeyen ekranda `reason="not-loaded"` yazılır.' },
  ],
  motion: {
    story: 'Default',
    moments: [
      { when: 'Ekran değişince', what: 'İki sayfa birlikte yana kayar. Çocuk ekranında yola üç pati izi düşer ve silinir.', tokens: ['motion.screen', 'motion.fade'], story: 'Default' },
      { when: 'Yeni şehre geçince', what: 'Tek renk zemin gelir, Tofy baştan başa yürür. O geçince zemin yeni şehrin üstünden açılır.', tokens: ['motion.fade'], story: 'City' },
      { when: 'Uygulamanın kapağı açılınca', what: 'Pasaport Tofy\'nin elinden kalkar, büyüyüp ekranı kaplar ve sol kenarından açılır.', tokens: ['motion.cover-lift', 'motion.cover-grow', 'motion.cover-open'], story: 'Cover' },
      { when: 'Gün bitince', what: 'Günün izi gecenin rengine döner ve büyüyüp ekranı kaplar. Veda onun üstünde belirir.', tokens: ['motion.night-grow', 'motion.night-reveal'], story: 'Night' },
    ],
  },
  writing: {
    rules: ['Yeni ekranın başlığı nerede olunduğunu söyler.', 'Geçiş için ayrı bir yazı yoktur.'],
    examples: [
      { audience: 'child', good: 'Where is the red bus?', bad: 'Next question is coming' },
      { audience: 'adult', good: 'Ece, bu hafta', bad: 'Rapor sayfasına yönlendiriliyorsunuz' },
    ],
  },
  accessibility: {
    keyboard: [{ keys: 'Herhangi bir tuş', does: 'Süren geçişi bitirir, tuş yeni ekranda çalışır.' }],
    says: ['Question 2 of 3. What does Mia buy?, heading level 1'],
    notes: [
      'Odak yeni ekranın ilk başlığına gider. Ekran kendi odağını seçtiyse yerinde kalır.',
      'Telefonda odak, geçiş bitip ekran yerine oturunca gider.',
      'Eski ekran geçiş sürerken okuyucuya kapalıdır.',
      'Azaltılmış harekette hiçbir şey kaymaz ve büyümez, yeni ekran 150 ms içinde belirir. Tofy yürümez.',
    ],
  },
  related: ['QuestionHeader', 'CityWindow', 'Celebration', 'CharacterStage'],
} satisfies ComponentDoc;
