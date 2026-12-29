// Mantığın beklediği süreler. Çekirdek token paketine bağlı değildir, o yüzden değerleri dosyaya yazılır: süre yine tek yerden, token'dan değişir.
import { readFileSync } from 'node:fs';
import { ms } from '../../packages/tokens/build/duration.ts';
import { root } from './components.ts';

/** Ad, token'ı (birden çoksa toplanır) ve mantığın onu ne için beklediği. */
const rows: readonly [name: string, tokens: string, text: string][] = [
  ['loadingShow', 'delay.spinner', 'Yükleme göstergesi bu süre geçmeden görünmez.'],
  ['loadingLong', 'delay.long', 'Bekleme bu süreyi geçince ne yapılabileceği yazılır.'],
  ['emblemStagger', 'delay.segment', 'Birden çok parça bu arayla dolar.'],
  ['emblemFill', 'motion.emblem-lift + motion.emblem-press + motion.emblem-settle', 'Bir parçanın dolması: kalkar, basar, oturur.'],
  ['cityWait', 'delay.breath', 'Dördüncü parçadan sonra şehir kutlamasına kadar geçen süre.'],
  ['characterBreath', 'delay.breath', 'Karakterin iki hareketi arasındaki en kısa nefes.'],
  ['answerColor', 'motion.state', 'Cevaptan sonra rengin geldiği süre.'],
  ['answerBar', 'motion.open', 'Geri bildirim çubuğunun gelişi.'],
  ['close', 'motion.close', 'Kapanan katmanın çıkışı.'],
  ['place', 'motion.place', 'Bir parçanın yerine oturması.'],
  ['land', 'delay.land', 'Uzağa giden harf ya da kart yerine varır, sesi o an duyulur.'],
  ['toggle', 'motion.toggle', 'Anahtarın topuzu karşı uca kayar.'],
  ['memoryTurn', 'motion.flip-small', 'Hafıza taşının dönmesi. Çift, ikinci taş yüzünü gösterince bulunmuş sayılır.'],
  ['reduced', 'motion.reduced', 'Azaltılmış harekette son durumun belirmesi.'],
  ['answerRetryTurn', 'budget.icon', '"Henüz değil" okunun bir turu.'],
  ['characterCorrect', 'budget.correct', 'Karakterin doğru cevap hareketi.'],
  ['characterNotYet', 'budget.not-yet', 'Karakterin "henüz değil" hareketi.'],
  ['taskCelebration', 'budget.task-done', 'Görev bitti kutlaması.'],
  ['stampPress', 'motion.stamp-press', 'Damganın hızlı basışı.'],
  ['stampLand', 'motion.stamp-press.delay + motion.stamp-press', 'Damganın inmeye başladığı andan kâğıda değdiği ana kadar.'],
  ['stampHold', 'delay.stamp-hold', 'Parmak kâğıtta bu kadar durunca damga basar. Daha kısa dokunuş da bir basıştır.'],
  ['stampSoak', 'delay.stamp-soak', 'Mürekkebin kâğıda işlemesi: bu kadar basılı duran damga dolu iz bırakır.'],
  ['stampAway', 'motion.icon', 'Basan damga kalkar ve gider.'],
  ['beatTask', 'beat.task', 'Görev ezgisinin son akoru: damga kâğıda değer ya da iki el çakışır.'],
  ['beatCity', 'beat.city', 'Şehir ezgisinde damganın kâğıda değdiği an.'],
  ['beatCityRise', 'beat.city-rise', 'Dört notanın ilki: karakter yerden kalkar.'],
  ['beatCityLand', 'beat.city-land', 'Son akor: karakter yere basar.'],
  ['cityCelebration', 'budget.city-done', 'Şehir bitti kutlaması.'],
  ['launch', 'budget.launch', 'Uygulamanın açılışı.'],
  ['launchPress', 'beat.launch', 'Açılışta amblemin bastığı an.'],
  ['launchWord', 'beat.launch-word', 'Açılışta ilk harfin yerine oturduğu an.'],
  ['launchEnd', 'beat.launch-end', 'Açılışta son harfin yerine oturduğu an, sesin son notası.'],
  ['launchLetter', 'motion.launch-letter', 'Açılışta bir harfin inişi.'],
  ['journeyStep', 'delay.step', 'Haritada bir adım.'],
  ['passportOpen', 'delay.passport', 'Pasaport açılır, kâğıt yatışır; yeni damga bundan sonra iner.'],
  ['toast', 'delay.toast', 'Kısa haberin ekranda kaldığı süre.'],
  ['toastWithAction', 'delay.toast-action', "İçinde eylem olan haber daha uzun kalır. Web'de süre verilmediyse kapatılana kadar durur (WCAG 2.2.1)."],
  ['memoryHold', 'delay.memory', 'Eşleşmeyen iki kartın açık kaldığı süre. Çocuk ikisini de okuyabilmeli.'],
  ['foundHold', 'delay.found', 'Bulunan nesnenin cümlesinin durduğu süre. Çocuk okuyabilmeli; sonra sıradaki sorulur.'],
  ['copied', 'delay.copied', 'Kopyalama butonunda "Copied" sözünün durduğu süre.'],
  ['typeahead', 'delay.typeahead', 'Yazarak seçmede iki tuş arasındaki en uzun ara.'],
  ['tooltip', 'delay.tooltip', 'Fare durduktan ya da parmak bastıktan sonra açıklamanın açılması.'],
  ['videoControls', 'delay.video-controls', 'Oynayan videonun kontrolleri son dokunuştan sonra bu kadar durur.'],
  ['speechStart', 'delay.speech-start', 'Mikrofon açıldıktan sonra ilk söz için beklenen süre.'],
  ['speechPause', 'delay.speech-pause', 'Konuşurken susunca beklenen süre. Çocuk düşünür ve duraksar, yetişkinden uzundur.'],
  ['speechStartAdult', 'delay.speech-start-adult', 'İlk söz için yetişkinin beklemesi.'],
  ['speechPauseAdult', 'delay.speech-pause-adult', 'Yetişkinin duraksaması.'],
  ['inkBatch', 'delay.ink', 'Art arda artan sayı bu kadar bekleyip bir kez duyurulur.'],
];

export const timingFile = (): string =>
  [
    '// scripts/index.ts yazar, elle değiştirme. Süreyi değiştirmek için packages/tokens/tokens/semantic/motion.json, listeyi değiştirmek için scripts/lib/timing.ts.',
    '/** Mantığın kullandığı süreler, milisaniye. Bileşen hareketin süresini token\'dan okur; burası yalnızca sıra ve bekleme içindir. */',
    'export const timing = {',
    ...rows.flatMap(([name, tokens, text]) => [`  /** ${text} \`${tokens}\` */`, `  ${name}: ${tokens.split(' + ').reduce((sum, path) => sum + ms(path), 0)},`]),
    '} as const;',
    '',
  ].join('\n');

type Sizes = Record<string, { $value: string; $description: string }>;
const sizesOf = (audience: string) => (JSON.parse(readFileSync(`${root}packages/tokens/tokens/semantic/audience.${audience}.json`, 'utf8')) as { 'default-size': Sizes })['default-size'];

/** `size` verilmeyince geçerli boyu CSS ve native tema kendi okur. Boya göre ikon ya da biçim seçen bileşen buradan sorar. */
export const defaultSizeFile = (): string => {
  const [child, adult] = [sizesOf('child').navigation!, sizesOf('adult').navigation!];
  return [
    "// scripts/index.ts yazar, elle değiştirme. Boyu değiştirmek için packages/tokens/tokens/semantic/audience.{child,adult}.json.",
    '/** Boy verilmezse kitle belirler. */',
    'export const defaultSize = {',
    `  /** ${child.$description}. \`default-size.navigation\` */`,
    `  navigation: { child: '${child.$value}', adult: '${adult.$value}' },`,
    '} as const;',
    '',
  ].join('\n');
};
