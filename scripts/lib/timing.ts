// Mantığın beklediği süreler. Çekirdek token paketine bağlı değildir, o yüzden değerleri dosyaya yazılır: süre yine tek yerden, token'dan değişir.
import { readFileSync } from 'node:fs';
import { root } from './components.ts';

type Group = 'motion' | 'delay' | 'budget' | 'beat';
const groups = JSON.parse(readFileSync(`${root}packages/tokens/tokens/semantic/motion.json`, 'utf8')) as Record<Group, Record<string, { $value: string | { duration: string; delay: string } }>>;
const raw = JSON.parse(readFileSync(`${root}packages/tokens/tokens/ref/motion.json`, 'utf8')) as { ref: { duration: Record<string, { $value?: { value: number } }> } };

/** Token'ın milisaniyesi: `delay.spinner`, `motion.open`, hareketin beklemesi `motion.open.delay`. */
function ms(path: string): number {
  const [group, name, part = 'duration'] = path.split('.') as [Group, string, ('duration' | 'delay')?];
  const value = groups[group][name!]?.$value;
  const step = /^\{ref\.duration\.(\d+)\}$/.exec((typeof value === 'object' ? value[part] : value) ?? '')?.[1];
  const found = step && raw.ref.duration[step]?.$value?.value;
  if (typeof found !== 'number') throw new Error(`Süre okunamadı: ${path}`);
  return found;
}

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
  ['toggle', 'motion.toggle', 'Anahtarın topuzu karşı uca kayar.'],
  ['reduced', 'motion.reduced', 'Azaltılmış harekette son durumun belirmesi.'],
  ['answerRetryTurn', 'budget.icon', '"Henüz değil" okunun bir turu.'],
  ['characterCorrect', 'budget.correct', 'Karakterin doğru cevap hareketi.'],
  ['characterNotYet', 'budget.not-yet', 'Karakterin "henüz değil" hareketi.'],
  ['taskCelebration', 'budget.task-done', 'Görev bitti kutlaması.'],
  ['stampPress', 'motion.stamp-press', 'Damganın hızlı basışı.'],
  ['stampLand', 'motion.stamp-press.delay + motion.stamp-press', 'Damganın inmeye başladığı andan kâğıda değdiği ana kadar.'],
  ['beatTask', 'beat.task', 'Görev ezgisinin son akoru: damga kâğıda değer ya da iki pati çakışır.'],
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
