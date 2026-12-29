import type { PoseName } from '@ds/art';
import { capitalize, formatNumber, joinList, plural } from '../logic/locale.ts';
import { skillNames, type Skill } from '../names/skills.ts';

const num = (value: number) => formatNumber(value, 'en');
const counted = (count: number, one: string, many: string) => `${num(count)} ${plural(count, one, many)}`;

export const common = {
  close: 'Close',
  back: 'Back',
  next: 'Next',
  previous: 'Previous',
  continue: 'Continue',
  cancel: 'Cancel',
  clear: 'Clear',
  done: 'Done',
  retry: 'Try again',
  loading: 'Loading',
  /** Boş bırakılabilen alanın adının yanında durur. */
  optional: 'optional',
  /** Telefonun ekran okuyucusu için: web'de bunu tarayıcı söyler. */
  readOnly: 'Read-only.',
  selected: 'selected',
  today: 'Today',
  /** Listedeki yeri: seçenek, menü satırı, sayfa. */
  position: (index: number, count: number) => `${index} of ${count}`,
};

// Yazı ve düzen
export const AvatarGroup = {
  /** "+3" yazısının okunuşu. */
  more: (count: number) => `${num(count)} more ${plural(count, 'person', 'people')}`,
};

/** Markanın adı buraya yazılmaz: `brands/<ad>/brand.json` içinden gelir. */
export const Logo = { alt: 'Logo' };

export const SplitView = {
  back: (list: string) => `Back to ${list}`,
};

// Eylem
export const Chip = {
  remove: (label: string) => `Remove ${label}`,
};

export const Link = {
  external: 'opens outside the app',
  newTab: 'opens in a new tab',
};

export const PullToRefresh = {
  /** Çekmeden yenileyen, görünen butonun yazısı. */
  refresh: 'Refresh',
  pull: 'Pull to refresh',
  release: 'Let go to refresh',
  loading: 'Refreshing',
  done: 'Up to date',
};

export const Toolbar = { more: 'More actions' };

export const FoldCard = {
  change: 'Change',
  /** Butonun okunuşu: neyin değişeceğini de söyler. */
  changeLabel: (label: string) => `Change ${label}`,
};

export const CopyButton = {
  copied: 'Copied',
  /** Butonun yanında görünür: yazı elle de alınabilir. */
  failed: 'It did not copy. Select the text and copy it.',
};

// Form
export const TextField = {
  clear: 'Clear',
  /** Sınırı olan alanda kalan yer. Textarea da bunu kullanır. */
  charactersLeft: (count: number) => (count <= 0 ? 'The field is full.' : `${counted(count, 'character', 'characters')} left`),
};

export const SearchField = {
  submit: 'Search',
  clear: 'Clear search',
  loading: 'Searching…',
  results: (count: number) => counted(count, 'result', 'results'),
  empty: 'No match. Try a shorter word.',
};

/** Azalt ve artır sözlerini Slider ve RangeSlider da kullanır. */
export const NumberInput = {
  decrease: (label: string) => `Decrease: ${label}`,
  increase: (label: string) => `Increase: ${label}`,
  between: (min: string, max: string) => `Between ${min} and ${max}`,
  atLeast: (min: string) => `At least ${min}`,
  atMost: (max: string) => `At most ${max}`,
};

export const RangeSlider = {
  start: 'From',
  end: 'To',
  value: (start: string, end: string) => `${start} to ${end}`,
};

export const Select = { placeholder: 'Pick one' };

export const Combobox = {
  open: 'Open the list',
  clear: 'Clear',
  loading: 'Loading the list',
  results: (count: number) => counted(count, 'result', 'results'),
  empty: 'No match. Try fewer letters.',
  more: 'Keep typing to see more.',
};

export const Calendar = {
  previousMonth: 'Previous month',
  nextMonth: 'Next month',
  day: 'Day',
  month: 'Month',
  year: 'Year',
  unavailable: 'This day is not available.',
};

export const DatePicker = {
  open: 'Open the calendar',
  clear: 'Clear the date',
  format: 'MM/DD/YYYY',
  invalid: 'Enter the date as MM/DD/YYYY.',
  tooEarly: (day: string) => `Choose ${day} or later.`,
  tooLate: (day: string) => `Choose ${day} or earlier.`,
};

export const TimePicker = {
  open: 'Open the list of times',
  clear: 'Clear the time',
  format: 'HH:MM',
  invalid: 'Enter the time as 18:30.',
  tooEarly: (time: string) => `Choose ${time} or later.`,
  tooLate: (time: string) => `Choose ${time} or earlier.`,
};

export const FileUpload = {
  choose: 'Choose a file',
  chooseMany: 'Choose files',
  drop: 'or drop it here',
  dropMany: 'or drop them here',
  dropActive: 'Drop to add',
  /** Kabul edilen türler: "PDF or CSV". */
  types: (types: readonly string[]) => joinList(types, 'en', 'or'),
  maxSize: (size: string) => `Up to ${size}`,
  list: 'Files',
  refusedType: (name: string, types: readonly string[]) => `${name} is another file type. Choose ${joinList(types, 'en', 'or')}.`,
  refusedSize: (name: string, size: string) => `${name} is over ${size}. Choose a smaller file.`,
  refusedEmpty: (name: string) => `${name} is empty. Choose another file.`,
  refusedCount: (max: number) => `You can add up to ${counted(max, 'file', 'files')}.`,
  loading: (name: string, percent?: string) => (percent === undefined ? `Uploading ${name}` : `Uploading ${name}, ${percent}`),
  done: (name: string) => `${name} is uploaded.`,
  /** Dosyanın kendi satırında: ad hemen üstünde yazar. */
  stopped: 'Stopped halfway. Try again.',
  /** Ekran okuyucuya söylenen: hangi dosya olduğu duyulur. */
  stoppedFile: (name: string) => `${name} stopped halfway. Try again.`,
  retry: (name: string) => `Try again: ${name}`,
  remove: (name: string) => `Remove ${name}`,
};

export const PasswordField = {
  show: 'Show password',
  hide: 'Hide password',
  shown: 'The password is visible.',
  hidden: 'The password is hidden.',
  ruleMet: 'done',
  ruleNotMet: 'not yet',
};

export const PinInput = {
  digits: (length: number) => `${length} digits`,
  letters: (length: number) => `${length} letters or digits`,
  filled: (count: number, length: number) => `${count} of ${length}`,
};

export const TagInput = {
  hint: 'Press Enter after each one.',
  added: (tags: readonly string[]) => `Added: ${tags.join(', ')}`,
  removed: (tags: readonly string[]) => `Removed: ${tags.join(', ')}`,
  duplicate: (tags: readonly string[]) => `Already on the list: ${tags.join(', ')}`,
  full: (max: number) => `You can add up to ${num(max)}.`,
  remove: (tag: string) => `Remove ${tag}`,
  /** Klavyeyle etikete gelince. */
  removeKey: 'Press Delete to remove it.',
};

export const LanguageSwitch = { label: 'Language' };

export const ThemeSwitch = { label: 'Theme', light: 'Light', dark: 'Dark', auto: 'Automatic' };

export const NumberPad = { delete: 'Delete', submit: 'Check', empty: 'Empty' };

export const Form = {
  saving: 'Saving…',
  saved: 'Saved.',
  /** Zorunlu ama boş alan. Tarayıcının kendi cümlesi kişinin diline uymaz. */
  required: 'Fill this in.',
  failed: 'Not saved. What you wrote is still here. Try again.',
};

/** Hata sayısı. Bir hatada özet çizilmez, odak alana gider; yine de tek başına kullanılabilir. */
export const ErrorSummary = {
  title: (count: number) => `${counted(count, 'thing', 'things')} to fix`,
  /** Düzelen satırın tikinin adı. */
  fixed: 'Fixed',
  /** Hepsi düzelince başlık. */
  allFixed: 'All fixed',
};

export const MultiSelect = {
  placeholder: 'Pick one or more',
  /** İlk seçimin yanında: "Reading, 2 more". */
  more: (first: string, count: number) => `${first}, ${num(count)} more`,
  selected: (count: number) => `${num(count)} picked`,
  search: 'Search the list',
  empty: 'No match. Try fewer letters.',
  full: (max: number) => `You can pick up to ${num(max)}.`,
};

export const FilterBar = {
  /** Dar kaptaki tek buton. */
  open: (count: number) => (count === 0 ? 'Filters' : `Filters: ${num(count)}`),
  /** Süzgecin butonu: "Skill: Reading". */
  chosen: (filter: string, choice: string) => `${filter}: ${choice}`,
  more: (choice: string, count: number) => `${choice}, ${num(count)} more`,
  clear: 'Clear all',
  cleared: 'All filters are clear.',
};

export const DateRangePicker = {
  open: 'Open the calendar',
  clear: 'Clear the dates',
  start: 'First day',
  end: 'Last day',
  value: (start: string, end: string) => `${start} to ${end}`,
  /** İlk gün seçilince söylenir ve takvimin üstünde yazar. */
  pickStart: 'Pick the first day.',
  pickEnd: 'Now pick the last day.',
  incomplete: 'Pick both days.',
  reversed: 'The last day comes before the first. Change one of them.',
  presets: 'Quick picks',
  days: (count: number) => counted(count, 'day', 'days'),
};

// Gezinme
/** Menünün adı. SideNavigation da bunu kullanır. */
export const NavigationBar = { label: 'Main' };

export const SideNavigation = { collapse: 'Make the menu narrow', expand: 'Make the menu wide' };

export const Breadcrumbs = {
  label: 'Where you are',
  backTo: (page: string) => `Back to ${page}`,
  more: 'Show the pages in between',
};

export const Pagination = {
  label: (label: string) => `${label}: pages`,
  previous: 'Previous page',
  next: 'Next page',
  page: (page: number) => `Page ${page}`,
  current: (page: number, count: number) => `Page ${page} of ${count}`,
  /** Dar kapta görünen yazı. */
  short: (page: number, count: number) => `${page} / ${count}`,
};

export const Stepper = {
  position: (step: number, count: number) => `Step ${step} of ${count}`,
  done: 'Done',
  current: 'You are here',
  ahead: 'Later',
};

export const SkipLink = { content: 'Skip to content' };

// Açılır katman
export const Toast = { region: 'Messages' };

/** İkonun okunuşu. Banner ve Toast da bunu kullanır. */
export const Alert = { info: 'Note', correct: 'Done', 'not-yet': 'Not yet', danger: 'Important' };

export const Tooltip = { label: 'More info' };

/** Onay butonunun yazısı hazır değildir: ne yapacağını uygulama yazar. */
export const AlertDialog = { failed: 'It did not work. Try again.' };

export const CoachMark = {
  position: (index: number, count: number) => `${index} of ${count}`,
  next: 'Next',
  done: 'Got it',
};

// Veri ve içerik
export const Carousel = {
  role: 'carousel',
  slide: 'slide',
  /** Ekran okuyucunun duyduğu sıra. */
  position: (item: number, count: number) => `${item} of ${count}`,
  /** Sekizden çok durakta noktaların yerine görünen yazı. */
  short: (stop: number, count: number) => `${stop} / ${count}`,
  go: (label: string) => `Go to ${label}`,
};

export const ProgressBar = {
  value: (value: string, max: string) => `${value} of ${max}`,
  /** Çubuğun yanında görünen yazı. */
  short: (value: string, max: string) => `${value} / ${max}`,
  unknown: 'In progress',
};

export const DescriptionList = { empty: 'Not added yet' };

export const Table = {
  selectAll: 'Select all rows',
  select: (row: string) => `Select ${row}`,
  selected: (count: number) => `${counted(count, 'row', 'rows')} selected`,
  sort: 'Sort by',
  sortBy: (column: string) => `Sort by ${column}`,
  ascending: (column: string) => `${column}, ascending order`,
  descending: (column: string) => `${column}, descending order`,
  loading: 'Loading the table',
  empty: 'No rows yet.',
};

/** Anın sözü. Timeline da bunu kullanır. */
export const Timestamp = {
  now: 'Just now',
  minutes: (count: number) => `${counted(count, 'minute', 'minutes')} ago`,
  today: 'Today',
  yesterday: 'Yesterday',
  tomorrow: 'Tomorrow',
  /** Gün ve saat birlikte: "Yesterday, 17:40". */
  at: (day: string, time: string) => `${day}, ${time}`,
};

export const Timeline = { empty: 'The first event will show here.' };

export const QRCode = { tooLong: 'This link is too long for a code. Use a shorter one.' };

export const AudioPlayer = {
  play: 'Play',
  pause: 'Pause',
  again: 'Listen again',
  loading: 'The sound is coming…',
  error: 'No sound right now. Try again.',
  position: 'Position',
  time: (current: string, total: string) => `${current} of ${total}`,
  backward: (seconds: number) => `Back ${seconds} seconds`,
  forward: (seconds: number) => `Forward ${seconds} seconds`,
  speed: 'Speed',
  rate: (rate: number) => `${num(rate)}×`,
  showText: 'Show the words',
  hideText: 'Hide the words',
};

export const VideoPlayer = {
  play: 'Play',
  pause: 'Pause',
  again: 'Watch again',
  loading: 'The video is coming…',
  error: 'No video right now. Try again.',
  position: 'Position',
  time: (current: string, total: string) => `${current} of ${total}`,
  backward: (seconds: number) => `Back ${seconds} seconds`,
  forward: (seconds: number) => `Forward ${seconds} seconds`,
  soundOff: 'Turn the sound off',
  soundOn: 'Turn the sound on',
  captions: 'Captions',
  captionsOff: 'Off',
  fullScreen: 'Full screen',
  exitFullScreen: 'Leave full screen',
};

// Soru
/** Konuşmanın geçtiği yer: `SceneCard`. */
export const SceneCard = { listen: 'Listen to the talk' };

export const QuestionHeader = {
  listen: 'Listen to the question',
  position: (question: number, count: number) => `Question ${question} of ${count}`,
};

export const ProcessFrames = {
  step: (step: number) => `Step ${step}`,
  /** Sıralamada numara görünmez; yeri yalnızca ekran okuyucu söyler. */
  place: (place: number, count: number) => `Place ${place} of ${count}`,
  moved: (frame: string, place: number, count: number) => `Place ${place} of ${count}: ${frame}`,
  earlier: (frame: string) => `Move earlier: ${frame}`,
  later: (frame: string) => `Move later: ${frame}`,
  /** Sıra denetlenince okunur. */
  result: (right: number, count: number) => (right === count ? 'Yes! All in place.' : `${right} of ${count} in place. Not yet.`),
  correct: 'In place',
  'not-yet': 'Not yet',
};

export const AnswerGroup = { keyboard: 'Use arrow keys to move, Space to answer.' };

/** Şıkkın üstünde görünen durum kelimesi. Renk tek başına anlam taşımaz. */
export const AnswerOption = { selected: 'Checking…', correct: 'Yes', 'not-yet': 'Not yet', revealed: 'This one', disabled: 'Tried' };

/** Çubuğun sözü `[kind]`, butonu `[kind-action]`. Hangisinin söyleneceğini `feedbackWords` seçer. */
export const FeedbackBar = {
  correct: 'Yes! That’s the one.',
  'not-yet': 'Not yet. Listen once more.',
  'not-yet-silent': 'Not yet. Look once more.',
  hint: 'Let’s look at it together.',
  revealed: 'This is the one.',
  'correct-action': 'Next',
  'not-yet-action': 'Listen',
  'hint-action': 'Show a hint',
  'revealed-action': 'Next',
  'again-action': 'Try again',
};

export const HintButton = { show: 'Show a hint', hide: 'Hide the hint' };

export const LessonProgress = {
  label: 'Questions',
  value: (value: number, total: number) => `${value} of ${total}`,
  /** Çubuğun yanında görünen yazı. Yüzde yazılmaz. */
  short: (value: number, total: number) => `${value} / ${total}`,
};

// Ses ve konuşma
export const AudioButton = {
  play: 'Listen',
  playText: (text: string) => `Listen: ${text}`,
  slowText: (text: string) => `Listen slowly: ${text}`,
  loading: 'The sound is coming…',
  error: 'No sound right now. Try again.',
};

/** Butonun altındaki söz konuşmanın hâline göre değişir: `[phase]`. */
export const SpeakButton = {
  idle: 'Tap and speak',
  asking: 'One moment…',
  listening: 'Your turn. I’m listening.',
  processing: 'One moment…',
  heard: 'I heard you.',
  'not-heard': 'Let’s say it once more.',
  denied: 'The microphone is off. Let’s listen instead.',
  unavailable: 'Speaking is not ready here. Let’s listen.',
  noisy: 'It’s loud here. Let’s find a quiet place.',
  offline: 'No internet now. Let’s listen instead.',
  slow: 'Let’s say it slowly.',
  'other-way': 'That’s okay. Let’s try another way.',
  start: (text: string) => `Tap and say: ${text}`,
  stop: 'Tap when you finish',
  skip: 'Listen instead',
  help: 'A grown-up can turn it on.',
};

/** Ses ayarlarını hem çocuk hem yetişkin görür. */
export const SoundSettings = {
  effects: 'Sound effects',
  effectsHint: 'Short sounds for taps and answers.',
  haptics: 'Vibration',
  hapticsHint: 'Small taps you can feel.',
  music: 'Music',
  musicHint: 'Quiet music between lessons.',
  try: 'Try',
  /** Dene butonunun okunuşu: "Try: Music". */
  tryChannel: (channel: string) => `Try: ${channel}`,
  /** Bu cihazda olmayan kanalın yanında yazar. */
  unavailable: 'Not on this device.',
  words: 'Words always play when you tap Listen.',
};

export const SoundWelcome = {
  title: 'Do you want sounds?',
  body: 'Tap to hear one first.',
  try: 'Hear a sound',
  on: 'Turn sounds on',
  off: 'Not now',
  later: 'You can change this later.',
};

// Oyun
export const WordCard = { selected: 'Picked', correct: 'Yes', 'not-yet': 'Not yet' };

export const FlashCard = { flip: 'Turn the card', front: 'Front side', back: 'Back side' };

export const MemoryTile = {
  position: (card: number, count: number) => `Card ${card} of ${count}`,
  hidden: (position: string) => `${position}, closed`,
  flipped: (text: string, position: string) => `${text}, ${position}`,
  matched: (text: string) => `${text}, pair found`,
  'not-yet': 'Not a pair yet.',
  done: 'You found all the pairs.',
};

export const MatchPair = {
  left: 'Left side',
  right: 'Right side',
  keyboard: 'Use arrow keys to move, Space to pick.',
  selected: (text: string) => `Picked: ${text}. Now pick its pair.`,
  matched: (text: string) => `${text}: pair found.`,
  'not-yet': 'Not a pair yet.',
  done: 'You found all the pairs.',
};

export const LetterTile = {
  letter: (letter: string) => `Letter ${letter}`,
  position: (letter: number, count: number) => `Letter ${letter} of ${count}`,
  placed: 'in the word',
  correct: 'in place',
  'not-yet': 'not yet',
};

export const SpellRow = {
  word: 'Your word',
  tray: 'Letters',
  empty: 'empty',
  takeBackLetter: (letter: string) => `Take back ${letter}`,
  /** Süre ileri sayar. */
  time: (time: string) => `Time: ${time}`,
  correct: 'Yes! That’s the word.',
  'not-yet': 'Not yet. The right letters stay.',
};

export const HiddenObject = {
  find: (object: string) => `Find the ${object}.`,
  found: (object: string) => `You found the ${object}.`,
  hint: (object: string) => `Look here for the ${object}.`,
  list: 'Things to find',
  remaining: (count: number) => `${count} to find`,
  done: 'You found them all.',
};

export const GameCard = { done: 'Done' };

// Yolculuk
export const SkillProgress = {
  reading: 'Reading',
  listening: 'Listening',
  speaking: 'Speaking',
  writing: 'Writing',
  /** Dört parçanın tek cümlede okunuşu. */
  summary: (done: readonly Skill[], city?: string) => {
    const next = skillNames.filter((skill) => !done.includes(skill));
    const parts = [done.length > 0 ? `${joinList(done, 'en')} done` : '', next.length > 0 ? `${joinList(next, 'en')} next` : ''];
    return `${city === undefined ? '' : `${city}. `}${capitalize(parts.filter(Boolean).join(', '), 'en')}.`;
  },
};

export const TaskStars = {
  stars: (count: number) => counted(count, 'star', 'stars'),
};

export const Stamp = {
  stamped: (city: string) => `${city} stamp`,
  empty: (city: string) => `A space for the ${city} stamp`,
  /** Damga basıldığı an duyurulur. */
  pressed: (city: string) => `${city} is in your passport.`,
};

export const PassportPage = {
  count: (count: number) => counted(count, 'stamp', 'stamps'),
  empty: 'No stamps yet. Where first?',
};

export const StampPress = {
  title: 'Press your stamp',
  help: 'Touch the page. Hold. Let go.',
  /** Yeri ve süreyi kendi seçen buton. */
  press: 'Stamp it',
  /** Eldeki damganın okunuşu ve klavyeyle basılışı. */
  stamp: (city: string) => `Press the ${city} stamp`,
  keys: 'Arrow keys move it. Hold Space. Let go.',
  done: (city: string) => `${city} is in!`,
  kept: 'It stays in your passport.',
};

/** Durağın okunuşu, hâline göre: `[status](city)`. */
export const JourneyMap = {
  done: (city: string) => `${city}, visited`,
  current: (city: string) => `${city}, you are here`,
  next: (city: string) => `${city}, next stop`,
  ahead: (city: string) => `${city}, later on the road`,
  arrived: (city: string) => `You are in ${city}.`,
};

export const VisitedDays = {
  total: (count: number) => (count <= 0 ? 'Ready for day one.' : `${counted(count, 'day', 'days')} on the road`),
  week: 'This week',
  /** Gelinen gün. Gelinmeyen günde yalnızca günün adı okunur. */
  visited: (day: string) => `${day}, visited`,
  today: (day: string) => `${day}, today`,
  todayVisited: (day: string) => `${day}, today, visited`,
};

export const InkCounter = {
  value: (count: number) => counted(count, 'ink drop', 'ink drops'),
  gained: (count: number, total: number) => `${num(count)} more ink ${plural(count, 'drop', 'drops')}. ${num(total)} in all.`,
};

// Karakter
const CharacterStageLines = {
  hello: 'The character smiles and waves.',
  'peek-in': 'The character peeks over the edge.',
  breathe: 'The character stands and smiles.',
  listen: 'The character listens closely.',
  speak: 'The character is talking.',
  point: 'The character points to one side.',
  correct: 'The character smiles with joy.',
  'not-yet': 'The character reaches out, smiling.',
  think: 'The character is thinking.',
  found: 'The character looks surprised and happy.',
  stamp: 'The character presses a stamp.',
  'high-five': 'The character offers a high five.',
  jump: 'The character jumps for joy.',
  walk: 'The character is walking.',
  'pass-by': 'The character walks past.',
  rest: 'The character rests, eyes closed.',
  welcome: 'The character welcomes you.',
  loading: 'The character gets things ready.',
  empty: 'The character waits and looks up.',
  offline: 'The character looks for the way.',
  /** Dokununca selam veren karakterin buton adı. */
  greet: 'Say hi',
};
/** Karakterin duruşu, tek cümle: `[motion]` ya da `[pose]`. Markanın kendi cümleleri ve kendi pozları `character.json` içindedir. */
export const CharacterStage = CharacterStageLines as typeof CharacterStageLines & Readonly<Record<PoseName, string>>;

export const SpeechBubble = { says: 'Hint:' };

export const Celebration = {
  action: 'Continue',
  ink: (count: number) => `${num(count)} more ink ${plural(count, 'drop', 'drops')}`,
};

// Durum
export const LoadingState = { title: 'Getting ready…', long: 'Still getting ready. You can wait or go back.' };

export const OfflineState = {
  title: 'No internet right now.',
  /** Bağlantı varken açılmayan sayfa. Kazanılanın durduğu hemen söylenir. */
  notLoaded: 'This page did not open.',
  safe: 'Your stamps are safe.',
  retry: 'Try again',
  retrying: 'Looking…',
};

export const DayDone = { day: 'That’s all for today!', break: 'Time for a break.', action: 'Bye for now' };

export const ParentGate = {
  title: 'Ask a grown-up',
  description: 'This part is for grown-ups.',
  // Kesintisiz boşluk: çarpma iki satıra bölünmez.
  question: (a: number, b: number) => `What is ${a}\u00a0×\u00a0${b}?`,
  answer: 'Answer',
  'not-yet': 'Not yet. Here is a new question.',
};

// Rapor
export const ReportCard = { nextStep: 'Next step', loading: 'Loading the report', empty: 'The report starts after the first lesson.' };

export const ReportBars = { loading: 'Loading the numbers', empty: 'The bars start after the first lesson.' };

/**
 * Bileşenlerin içinde duran bütün hazır metinler. Kaynak dil İngilizcedir; `tr.ts` aynı anahtarları taşır.
 * Öbek adı bileşenin adıdır, birden çok bileşende geçen sözler `common` içindedir.
 * Duruma göre değişen sözlerin anahtarı durumun adıdır: `messages.AnswerOption[status]`.
 * Burada marka adı geçmez: markanın kendi sözleri `brands/<ad>/messages` içindedir ve bunların yerine geçer.
 */
export const english = {
  common, AvatarGroup, Logo, SplitView, Chip, Link, PullToRefresh, Toolbar, TextField, SearchField, NumberInput, RangeSlider, Select, Combobox,
  Calendar, DatePicker, TimePicker, FileUpload, PasswordField, PinInput, TagInput, LanguageSwitch, ThemeSwitch, NumberPad, NavigationBar,
  SideNavigation, Breadcrumbs, Pagination, Stepper, SkipLink, Toast, Alert, Tooltip, Carousel, ProgressBar, DescriptionList, Table,
  AudioPlayer, VideoPlayer, QuestionHeader, ProcessFrames, AnswerGroup, AnswerOption, FeedbackBar, HintButton, LessonProgress, AudioButton,
  SpeakButton, WordCard, FlashCard, MemoryTile, MatchPair, LetterTile, SpellRow, HiddenObject, GameCard, SkillProgress, TaskStars, Stamp,
  PassportPage, StampPress, JourneyMap, VisitedDays, InkCounter, CharacterStage, SpeechBubble, Celebration, LoadingState, OfflineState, DayDone, ParentGate,
  ReportCard, ReportBars, CopyButton, Form, ErrorSummary, MultiSelect, FilterBar, DateRangePicker, AlertDialog, CoachMark, Timestamp, Timeline,
  QRCode, SoundSettings, SoundWelcome, FoldCard, SceneCard,
};

/** Hazır metinlerin tipi. Her dil aynı anahtarları taşır. */
export type Messages = typeof english;
