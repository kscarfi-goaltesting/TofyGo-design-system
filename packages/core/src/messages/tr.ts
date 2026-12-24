import { capitalize, formatNumber, joinList } from '../logic/locale.ts';
import { pawSkills, type PawSkill } from '../logic/paw-progress.ts';
import type { Messages } from './en.ts';

const num = (value: number) => formatNumber(value, 'tr');
const skills: Readonly<Record<PawSkill, string>> = { reading: 'okuma', listening: 'dinleme', speaking: 'konuşma', writing: 'yazma' };
const skillList = (list: readonly PawSkill[]) => joinList(list.map((skill) => skills[skill]), 'tr');

export const common: Messages['common'] = {
  close: 'Kapat',
  back: 'Geri',
  next: 'Sonraki',
  previous: 'Önceki',
  continue: 'Devam et',
  cancel: 'Vazgeç',
  clear: 'Temizle',
  done: 'Tamam',
  retry: 'Yeniden dene',
  loading: 'Yükleniyor',
  optional: 'isteğe bağlı',
  selected: 'seçili',
  today: 'Bugün',
  position: (index, count) => `${count} içinden ${index}.`,
};

export const AvatarGroup: Messages['AvatarGroup'] = { more: (count) => `${num(count)} kişi daha` };

export const Logo: Messages['Logo'] = { alt: 'TofyGo' };

export const SplitView: Messages['SplitView'] = { back: (list) => `Geri: ${list}` };

export const Chip: Messages['Chip'] = { remove: (label) => `Kaldır: ${label}` };

export const Link: Messages['Link'] = { external: 'TofyGo dışında açılır', newTab: 'yeni sekmede açılır' };

export const PullToRefresh: Messages['PullToRefresh'] = {
  refresh: 'Yenile',
  pull: 'Yenilemek için çek',
  release: 'Yenilemek için bırak',
  loading: 'Yenileniyor',
  done: 'Güncel',
};

export const Toolbar: Messages['Toolbar'] = { more: 'Diğer işlemler' };

export const TextField: Messages['TextField'] = {
  clear: 'Temizle',
  charactersLeft: (count) => (count <= 0 ? 'Alan doldu.' : `${num(count)} karakter kaldı`),
};

export const SearchField: Messages['SearchField'] = {
  submit: 'Ara',
  clear: 'Aramayı temizle',
  loading: 'Aranıyor…',
  results: (count) => `${num(count)} sonuç`,
  empty: 'Sonuç yok. Daha kısa bir kelime dene.',
};

export const NumberInput: Messages['NumberInput'] = {
  decrease: (label) => `Azalt: ${label}`,
  increase: (label) => `Artır: ${label}`,
  between: (min, max) => `${min} ile ${max} arası`,
  atLeast: (min) => `En az ${min}`,
  atMost: (max) => `En çok ${max}`,
};

export const RangeSlider: Messages['RangeSlider'] = { start: 'En az', end: 'En çok', value: (start, end) => `${start} ile ${end} arası` };

export const Select: Messages['Select'] = { placeholder: 'Birini seç' };

export const Combobox: Messages['Combobox'] = {
  open: 'Listeyi aç',
  clear: 'Temizle',
  loading: 'Liste yükleniyor',
  results: (count) => `${num(count)} sonuç`,
  empty: 'Sonuç yok. Daha az harf yaz.',
  more: 'Devamı için yazmayı sürdür.',
};

export const Calendar: Messages['Calendar'] = {
  previousMonth: 'Önceki ay',
  nextMonth: 'Sonraki ay',
  day: 'Gün',
  month: 'Ay',
  year: 'Yıl',
  unavailable: 'Bu gün seçilemez.',
};

export const DatePicker: Messages['DatePicker'] = {
  open: 'Takvimi aç',
  clear: 'Tarihi temizle',
  format: 'GG.AA.YYYY',
  invalid: 'Tarihi GG.AA.YYYY olarak yaz.',
  tooEarly: (day) => `En erken ${day} seçilebilir.`,
  tooLate: (day) => `En geç ${day} seçilebilir.`,
};

export const TimePicker: Messages['TimePicker'] = {
  open: 'Saat listesini aç',
  clear: 'Saati temizle',
  format: 'SS:DD',
  invalid: 'Saati 18:30 gibi yaz.',
  tooEarly: (time) => `En erken ${time} seçilebilir.`,
  tooLate: (time) => `En geç ${time} seçilebilir.`,
};

export const FileUpload: Messages['FileUpload'] = {
  choose: 'Dosya seç',
  chooseMany: 'Dosyaları seç',
  drop: 'ya da buraya bırak',
  dropActive: 'Eklemek için bırak',
  types: (types) => joinList(types, 'tr', 'or'),
  maxSize: (size) => `En çok ${size}`,
  list: 'Dosyalar',
  refusedType: (name, types) => `${name} başka türde bir dosya. Kabul edilen: ${joinList(types, 'tr', 'or')}.`,
  refusedSize: (name, size) => `${name} çok büyük, sınır ${size}. Daha küçük bir dosya seç.`,
  refusedEmpty: (name) => `${name} boş. Başka bir dosya seç.`,
  refusedCount: (max) => `En çok ${num(max)} dosya ekleyebilirsin.`,
  loading: (name, percent) => (percent === undefined ? `${name} yükleniyor` : `${name} yükleniyor, ${percent}`),
  done: (name) => `${name} yüklendi.`,
  stopped: (name) => `${name} yarıda kaldı. Yeniden dene.`,
  retry: (name) => `Yeniden dene: ${name}`,
  remove: (name) => `Kaldır: ${name}`,
};

export const PasswordField: Messages['PasswordField'] = {
  show: 'Şifreyi göster',
  hide: 'Şifreyi gizle',
  shown: 'Şifre görünüyor.',
  hidden: 'Şifre gizli.',
  ruleMet: 'tamam',
  ruleNotMet: 'henüz değil',
};

export const PinInput: Messages['PinInput'] = {
  digits: (length) => `${length} rakam`,
  letters: (length) => `${length} harf ya da rakam`,
  filled: (count, length) => `${length} içinden ${count}`,
};

export const TagInput: Messages['TagInput'] = {
  hint: 'Her birinden sonra Enter’a bas.',
  added: (tags) => `Eklendi: ${tags.join(', ')}`,
  removed: (tags) => `Kaldırıldı: ${tags.join(', ')}`,
  duplicate: (tags) => `Zaten listede: ${tags.join(', ')}`,
  full: (max) => `En çok ${num(max)} tane ekleyebilirsin.`,
  remove: (tag) => `Kaldır: ${tag}`,
};

export const LanguageSwitch: Messages['LanguageSwitch'] = { label: 'Dil' };

export const ThemeSwitch: Messages['ThemeSwitch'] = { label: 'Tema', light: 'Açık', dark: 'Koyu', auto: 'Otomatik' };

export const NumberPad: Messages['NumberPad'] = { delete: 'Sil', submit: 'Kontrol et', empty: 'Boş' };

export const NavigationBar: Messages['NavigationBar'] = { label: 'Ana menü' };

export const SideNavigation: Messages['SideNavigation'] = { collapse: 'Menüyü daralt', expand: 'Menüyü genişlet' };

export const Breadcrumbs: Messages['Breadcrumbs'] = { label: 'Bulunduğun yer', backTo: (page) => `Geri: ${page}`, more: 'Aradaki sayfaları göster' };

export const Pagination: Messages['Pagination'] = {
  label: (label) => `${label}: sayfalar`,
  previous: 'Önceki sayfa',
  next: 'Sonraki sayfa',
  page: (page) => `${page}. sayfa`,
  current: (page, count) => `${page}. sayfa, toplam ${count}`,
  short: (page, count) => `${page} / ${count}`,
};

export const Stepper: Messages['Stepper'] = { position: (step, count) => `${step}. adım, toplam ${count}`, done: 'Tamam', current: 'Buradasın', ahead: 'Sonra' };

export const SkipLink: Messages['SkipLink'] = { content: 'İçeriğe geç' };

export const Toast: Messages['Toast'] = { region: 'Bildirimler' };

export const Alert: Messages['Alert'] = { info: 'Bilgi', correct: 'Tamam', 'not-yet': 'Henüz değil', critical: 'Önemli' };

export const Tooltip: Messages['Tooltip'] = { label: 'Daha fazla bilgi' };

export const Carousel: Messages['Carousel'] = {
  role: 'kaydırmalı dizi',
  slide: 'parça',
  position: (item, count) => `${count} içinden ${item}`,
  short: (stop, count) => `${stop} / ${count}`,
  go: (label) => `Git: ${label}`,
};

export const ProgressBar: Messages['ProgressBar'] = { value: (value, max) => `${max} içinden ${value}`, short: (value, max) => `${value} / ${max}`, unknown: 'Sürüyor' };

export const DescriptionList: Messages['DescriptionList'] = { empty: 'Henüz eklenmedi' };

export const Table: Messages['Table'] = {
  selectAll: 'Bütün satırları seç',
  select: (row) => `Seç: ${row}`,
  selected: (count) => `${num(count)} satır seçili`,
  sort: 'Sıralama',
  sortBy: (column) => `Sırala: ${column}`,
  ascending: (column) => `${column}, artan sırada`,
  descending: (column) => `${column}, azalan sırada`,
  loading: 'Tablo yükleniyor',
  empty: 'Henüz satır yok.',
};

export const AudioPlayer: Messages['AudioPlayer'] = {
  play: 'Oynat',
  pause: 'Duraklat',
  again: 'Bir daha dinle',
  loading: 'Ses geliyor…',
  error: 'Şu an ses yok. Yeniden dene.',
  position: 'Konum',
  time: (current, total) => `${current}, toplam ${total}`,
  backward: (seconds) => `${seconds} saniye geri`,
  forward: (seconds) => `${seconds} saniye ileri`,
  speed: 'Hız',
  rate: (rate) => `${num(rate)}×`,
  showText: 'Yazıyı göster',
  hideText: 'Yazıyı gizle',
};

export const VideoPlayer: Messages['VideoPlayer'] = {
  play: 'Oynat',
  pause: 'Duraklat',
  again: 'Bir daha izle',
  loading: 'Video geliyor…',
  error: 'Şu an video yok. Yeniden dene.',
  position: 'Konum',
  time: (current, total) => `${current}, toplam ${total}`,
  backward: (seconds) => `${seconds} saniye geri`,
  forward: (seconds) => `${seconds} saniye ileri`,
  soundOff: 'Sesi kapat',
  soundOn: 'Sesi aç',
  captions: 'Altyazı',
  captionsOff: 'Kapalı',
  fullScreen: 'Tam ekran',
  exitFullScreen: 'Tam ekrandan çık',
};

export const QuestionHeader: Messages['QuestionHeader'] = { listen: 'Soruyu dinle', position: (question, count) => `${question}. soru, toplam ${count}` };

export const ProcessFrames: Messages['ProcessFrames'] = {
  step: (step) => `${step}. adım`,
  place: (place, count) => `${place}. sıra, toplam ${count}`,
  moved: (frame, place, count) => `${place}. sıra, toplam ${count}: ${frame}`,
  earlier: (frame) => `Öne al: ${frame}`,
  later: (frame) => `Arkaya al: ${frame}`,
  result: (right, count) => (right === count ? 'Evet! Hepsi yerinde.' : `${count} kareden ${right} tanesi yerinde. Henüz değil.`),
  correct: 'Yerinde',
  'not-yet': 'Henüz değil',
};

export const AnswerGroup: Messages['AnswerGroup'] = { keyboard: 'Ok tuşlarıyla gez, Boşluk tuşuyla yanıtla.' };

export const AnswerOption: Messages['AnswerOption'] = { selected: 'Bakıyoruz…', correct: 'Evet', 'not-yet': 'Henüz değil', revealed: 'İşte bu', disabled: 'Denendi' };

export const FeedbackBar: Messages['FeedbackBar'] = {
  correct: 'Evet! İşte bu.',
  'not-yet': 'Henüz değil. Bir daha dinle.',
  'not-yet-silent': 'Henüz değil. Bir daha bak.',
  hint: 'Gel, birlikte bakalım.',
  revealed: 'Cevap bu.',
  'correct-action': 'Sonraki',
  'not-yet-action': 'Dinle',
  'hint-action': 'İpucu göster',
  'revealed-action': 'Sonraki',
  'again-action': 'Yeniden dene',
};

export const HintButton: Messages['HintButton'] = { show: 'İpucu göster', hide: 'İpucunu gizle' };

export const LessonProgress: Messages['LessonProgress'] = { label: 'Sorular', value: (value, total) => `${total} içinden ${value}`, short: (value, total) => `${value} / ${total}` };

export const AudioButton: Messages['AudioButton'] = {
  play: 'Dinle',
  playText: (text) => `Dinle: ${text}`,
  slowText: (text) => `Yavaş dinle: ${text}`,
  loading: 'Ses geliyor…',
  error: 'Şu an ses yok. Yeniden dene.',
};

export const SpeakButton: Messages['SpeakButton'] = {
  idle: 'Dokun ve konuş',
  asking: 'Bir saniye…',
  listening: 'Seni dinliyorum.',
  processing: 'Bir saniye…',
  heard: 'Seni duydum.',
  'not-heard': 'Bir kez daha söyleyelim.',
  denied: 'Mikrofon kapalı. Onun yerine dinleyelim.',
  unavailable: 'Burada konuşma açık değil. Haydi dinleyelim.',
  start: (text) => `Dokun ve söyle: ${text}`,
  stop: 'Bitince dokun',
  skip: 'Onun yerine dinle',
  help: 'Bir büyüğün açabilir.',
};

export const WordCard: Messages['WordCard'] = { selected: 'Seçildi', correct: 'Evet', 'not-yet': 'Henüz değil' };

export const FlashCard: Messages['FlashCard'] = { flip: 'Kartı çevir', front: 'Ön yüz', back: 'Arka yüz' };

export const MemoryTile: Messages['MemoryTile'] = {
  position: (card, count) => `${card}. kart, toplam ${count}`,
  hidden: (position) => `${position}, kapalı`,
  flipped: (text, position) => `${text}, ${position}`,
  matched: (text) => `${text}, eşi bulundu`,
  'not-yet': 'Henüz eş değil.',
  done: 'Bütün eşleri buldun.',
};

export const MatchPair: Messages['MatchPair'] = {
  left: 'Sol taraf',
  right: 'Sağ taraf',
  keyboard: 'Ok tuşlarıyla gez, Boşluk tuşuyla seç.',
  selected: (text) => `Seçildi: ${text}. Şimdi eşini seç.`,
  matched: (text) => `${text}: eşi bulundu.`,
  'not-yet': 'Henüz eş değil.',
  done: 'Bütün eşleri buldun.',
};

export const LetterTile: Messages['LetterTile'] = {
  letter: (letter) => `${letter} harfi`,
  position: (letter, count) => `${letter}. harf, toplam ${count}`,
  placed: 'kelimede',
  correct: 'yerinde',
  'not-yet': 'henüz değil',
};

export const SpellRow: Messages['SpellRow'] = {
  word: 'Kelimen',
  tray: 'Harfler',
  empty: 'boş',
  takeBackLetter: (letter) => `Geri al: ${letter}`,
  time: (time) => `Süre: ${time}`,
  correct: 'Evet! Kelime bu.',
  'not-yet': 'Henüz değil. Doğru harfler yerinde kalıyor.',
};

export const HiddenObject: Messages['HiddenObject'] = {
  find: (object) => `Şunu bul: ${object}.`,
  found: (object) => `Buldun: ${object}.`,
  hint: (object) => `Buraya bak: ${object}.`,
  list: 'Bulunacaklar',
  remaining: (count) => `Bulunacak: ${count}`,
  done: 'Hepsini buldun.',
};

export const GameCard: Messages['GameCard'] = { done: 'Tamam' };

export const PawProgress: Messages['PawProgress'] = {
  reading: 'Okuma',
  listening: 'Dinleme',
  speaking: 'Konuşma',
  writing: 'Yazma',
  summary: (done, city) => {
    const next = pawSkills.filter((skill) => !done.includes(skill));
    const parts = [done.length > 0 ? `${skillList(done)} tamam` : '', next.length > 0 ? `sırada ${skillList(next)}` : ''];
    return `${city === undefined ? '' : `${city}. `}${capitalize(parts.filter(Boolean).join(', '), 'tr')}.`;
  },
};

export const TaskStars: Messages['TaskStars'] = { stars: (count) => `${num(count)} yıldız` };

export const Stamp: Messages['Stamp'] = {
  stamped: (city) => `${city} damgası`,
  empty: (city) => `${city} damgasının yeri`,
  pressed: (city) => `${city} artık pasaportunda.`,
};

export const PassportPage: Messages['PassportPage'] = { count: (count) => `${num(count)} damga`, empty: 'Henüz damga yok. Önce nereye?' };

export const JourneyMap: Messages['JourneyMap'] = {
  done: (city) => `${city}, gezildi`,
  current: (city) => `${city}, buradasın`,
  next: (city) => `${city}, sıradaki durak`,
  ahead: (city) => `${city}, yolun devamında`,
  arrived: (city) => `Şimdi buradasın: ${city}.`,
};

export const VisitedDays: Messages['VisitedDays'] = {
  total: (count) => (count <= 0 ? 'İlk güne hazırız.' : `Yolda ${num(count)} gün`),
  week: 'Bu hafta',
  visited: (day) => `${day}, pati izi`,
  today: (day) => `${day}, bugün`,
  todayVisited: (day) => `${day}, bugün, pati izi`,
};

export const InkCounter: Messages['InkCounter'] = {
  value: (count) => `${num(count)} mürekkep damlası`,
  gained: (count, total) => `${num(count)} damla daha. Toplam ${num(total)}.`,
};

export const TofyStage: Messages['TofyStage'] = {
  hello: 'Tofy gülümseyerek el sallıyor.',
  'peek-in': 'Tofy kenardan merakla bakıyor.',
  breathe: 'Tofy ayakta duruyor, gülümsüyor.',
  listen: 'Tofy patisini kulağına koymuş, dinliyor.',
  speak: 'Tofy patilerini açmış, konuşuyor.',
  point: 'Tofy patisiyle yanı gösteriyor.',
  correct: 'Tofy sevinçle gülümsüyor.',
  'not-yet': 'Tofy gülümsüyor ve patisini uzatıyor.',
  think: 'Tofy patisi çenesinde, düşünüyor.',
  found: 'Tofy şaşırmış ve sevinmiş.',
  stamp: 'Tofy sarı bir pati izi basıyor.',
  'high-five': 'Tofy pati çakmak için patisini kaldırmış.',
  jump: 'Tofy iki patisi havada zıplıyor.',
  walk: 'Tofy yürüyor.',
  'pass-by': 'Tofy iz bırakarak yürüyüp geçiyor.',
  rest: 'Tofy oturmuş, gözleri kapalı dinleniyor.',
  passport: 'Tofy mor bir pasaport uzatıyor.',
  suitcase: 'Tofy mor bir valiz hazırlıyor.',
  map: 'Tofy haritaya bakıyor.',
  waiting: 'Tofy oturmuş, yukarı bakıyor.',
  reading: 'Tofy mor bir kitap okuyor.',
  writing: 'Tofy sarı bir kalemle yazıyor.',
  sign: 'Tofy boş bir levha tutuyor.',
  istanbul: 'Tofy bir simit kaldırıyor.',
  london: 'Tofy mor bir şemsiye tutuyor.',
  'new-york': 'Tofy bir basketbol topu tutuyor.',
  tokyo: 'Tofy bohçaya sarılı öğle yemeği tutuyor.',
  greet: 'Tofy’ye selam ver',
};

export const SpeechBubble: Messages['SpeechBubble'] = { says: 'Tofy diyor ki:' };

export const Celebration: Messages['Celebration'] = { action: 'Devam et', ink: (count) => `${num(count)} mürekkep damlası daha` };

export const LoadingPaws: Messages['LoadingPaws'] = { title: 'Valiz hazırlanıyor…', long: 'Hâlâ hazırlanıyor. Bekleyebilir ya da geri dönebilirsin.' };

export const OfflineState: Messages['OfflineState'] = { title: 'Şu an internet yok.', retry: 'Yeniden dene', retrying: 'Aranıyor…' };

export const DayDone: Messages['DayDone'] = { day: 'Bugünlük bu kadar!', break: 'Mola zamanı.', action: 'Hoşça kal, Tofy' };

export const ParentGate: Messages['ParentGate'] = {
  title: 'Bir büyüğünü çağır',
  description: 'Bu bölüm yetişkinler için.',
  question: (a, b) => `${a}\u00a0×\u00a0${b} kaç eder?`,
  answer: 'Cevap',
  'not-yet': 'Henüz değil. Yeni bir soru geldi.',
};

export const ReportCard: Messages['ReportCard'] = { nextStep: 'Sıradaki adım', loading: 'Rapor yükleniyor', empty: 'Rapor ilk dersten sonra başlar.' };

export const ReportBars: Messages['ReportBars'] = { loading: 'Sayılar yükleniyor', empty: 'Çubuklar ilk dersten sonra dolar.' };

/**
 * Türkçe hazır metinler. Eksik ya da fazla anahtar derlenmez.
 * Değişen ada ek getirilmez: "Kaldır: Deniz" yazılır, "Deniz'i kaldır" yazılmaz; ekin sesi ada göre değişir.
 */
export const trMessages: Messages = {
  common, AvatarGroup, Logo, SplitView, Chip, Link, PullToRefresh, Toolbar, TextField, SearchField, NumberInput, RangeSlider, Select, Combobox,
  Calendar, DatePicker, TimePicker, FileUpload, PasswordField, PinInput, TagInput, LanguageSwitch, ThemeSwitch, NumberPad, NavigationBar,
  SideNavigation, Breadcrumbs, Pagination, Stepper, SkipLink, Toast, Alert, Tooltip, Carousel, ProgressBar, DescriptionList, Table,
  AudioPlayer, VideoPlayer, QuestionHeader, ProcessFrames, AnswerGroup, AnswerOption, FeedbackBar, HintButton, LessonProgress, AudioButton,
  SpeakButton, WordCard, FlashCard, MemoryTile, MatchPair, LetterTile, SpellRow, HiddenObject, GameCard, PawProgress, TaskStars, Stamp,
  PassportPage, JourneyMap, VisitedDays, InkCounter, TofyStage, SpeechBubble, Celebration, LoadingPaws, OfflineState, DayDone, ParentGate,
  ReportCard, ReportBars,
};
