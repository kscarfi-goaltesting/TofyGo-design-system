import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Uygulama açılırken bir kez oynar: amblem basar, markanın adı harf harf yerine oturur.',
  when: ['Uygulama soğuk açılıyorsa: sistemin açılış görüntüsünden hemen sonra.', 'Web uygulaması ilk ekranını hazırlıyorsa.'],
  whenNot: [
    { text: 'Uygulama arka plandan dönüyorsa: doğrudan kalınan ekran gelir' },
    { text: 'Bir ekran yükleniyorsa', use: 'LoadingState' },
    { text: 'Bir ekrandan öbürüne geçiliyorsa', use: 'ScreenTransition' },
    { text: 'Yalnızca logo gösterilecekse', use: 'Logo' },
  ],
  anatomy: {
    story: 'Default',
    width: 390,
    parts: [
      { name: 'Zemin', selector: '.ds-app-opening', text: 'Markanın rengi, sistemin açılış görüntüsüyle aynıdır.' },
      { name: 'Dev iz', selector: '.ds-app-opening__print', text: 'Basan amblemin bıraktığı iz. Amblemi olmayan markada yoktur.' },
      { name: 'Ad', selector: '.ds-app-opening__word', text: 'Logonun harfleri, markanın dosyasından.' },
    ],
  },
  rules: [
    { id: 'once', audience: 'child', do: 'Açılış bir kez oynar, sonra ilk ekran gelir.', dont: 'Her ekran değişiminde logo yeniden oynar.', why: 'Çocuk uygulamayı günde birkaç kez açar. Aynı animasyonu her adımda beklemek dersi yavaşlatır.' },
    { id: 'nothing-else', audience: 'child', do: 'Ekranda yalnızca amblem ve ad var.', dont: 'Açılışın üstünde slogan, sürüm ya da buton var.', why: 'Açılış 1,2 saniye sürer. Okunacak bir şey konursa ya okunamaz ya da açılış uzar.' },
    { id: 'tap-anywhere', audience: 'child', do: 'Atlamak için ekranın herhangi bir yerine dokunulur.', dont: 'Köşede küçük bir "Skip" butonu.', why: 'Buton çocuğa bir seçim yapması gerektiğini söyler. Açılış o butonu bulup basmaktan kısadır.' },
  ],
  behavior: [
    { topic: 'Bitiş', text: '1200 ms sonra uygulama hazırsa `onFinish` bir kez çalışır. Uygulama o anda ilk ekranını çizer.' },
    { topic: 'Atlama', text: 'Dokunuş ya da herhangi bir tuş son kareye geçirir. Çocuk beklemek zorunda kalmaz.' },
    { topic: 'Bekleme', text: '`ready={false}` iken son karede durur. Bir saniyeyi geçerse adın altında bekleme işareti belirir, ad kıpırdamaz.' },
    { topic: 'Dar ekran', text: 'Ad, ekranın eninin yüzde sekseninde kalır. Dev iz kenarlardan taşar, sayfayı kaydırmaz.' },
    { topic: 'Geniş ekran', text: 'Ad 280 pikselde kalır, dev izin tamamı görünür.' },
    { topic: 'Amblemsiz marka', text: 'İlk harf amblemin yerine 200 ms\'de iner. Boş bir an kalmaz.' },
    { topic: 'Boş hâl', text: 'Yoktur: ad her zaman çizilir.' },
    { topic: 'Uzun metin', text: 'Yazı yoktur, ad bir çizimdir. Metin boyu ayarı onu büyütmez.' },
    { topic: 'Hata hâli', text: 'Uygulama açılamıyorsa hatayı `ErrorState` gösterir. Açılış kendi başına hata söylemez.' },
  ],
  motion: {
    story: 'Ended',
    moments: [
      { when: '0 ile 200 ms', what: 'Amblem ağır kalkar, hızlı basar. Açılış sesinin ilk vuruşu basış anındadır.', tokens: ['motion.emblem-lift', 'motion.emblem-press', 'beat.launch'] },
      { when: '200 ile 480 ms', what: 'Amblem erir, aynı yerden dev izi büyür.', tokens: ['motion.launch-print'] },
      { when: '400 ile 860 ms', what: 'Harfler soldan sağa yerine iner. Sonuncusu sesin son notasında değer.', tokens: ['motion.launch-letter', 'beat.launch-word', 'beat.launch-end'] },
      { when: '1200 ms', what: 'Son kare durur, uygulama ilk ekranını gösterir.', tokens: ['budget.launch'] },
    ],
  },
  writing: {
    rules: ['Açılışta yazı yoktur, yalnızca markanın adı durur.', 'Bekleme sözü ekran okuyucu içindir: "Loading".'],
    examples: [
      { audience: 'child', good: 'TofyGo', bad: 'Welcome back! We missed you' },
      { audience: 'adult', good: 'Loading', bad: 'Please wait while we load your content' },
    ],
  },
  accessibility: {
    keyboard: [{ keys: 'Herhangi bir tuş', does: 'Son kareye geçer.' }],
    says: ['TofyGo, image'],
    notes: [
      'Odak almaz. Açılış bitince odağı ilk ekranın başlığına uygulama verir.',
      'Azaltılmış harekette parçalar oynamaz: son kare 150 ms\'de belirir ve uygulama hazırsa hemen biter.',
      'Ses kapalı başlar. Açık olsa da telefon sessizdeyse duyulmaz. Web\'de tarayıcı, sayfaya ilk dokunuştan önce ses çalmaz.',
    ],
  },
  related: ['Logo', 'LoadingState', 'ScreenTransition', 'SoundWelcome'],
} satisfies ComponentDoc;
