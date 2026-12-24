import { capitalize, formatNumber, joinList, plural } from '../logic/locale.ts';
import { pawSkills, type PawSkill } from '../logic/paw-progress.ts';

const num = (value: number) => formatNumber(value, 'en');
const counted = (count: number, one: string, many: string) => `${num(count)} ${plural(count, one, many)}`;

/**
 * Bileşenlerin içinde duran bütün hazır metinler. Kaynak dil İngilizcedir; `tr.ts` aynı anahtarları taşır.
 * Öbek adı bileşenin adıdır, birden çok bileşende geçen sözler `common` içindedir.
 * Duruma göre değişen sözlerin anahtarı durumun adıdır: `messages.AnswerOption[status]`.
 */
export const enMessages = {
  common: {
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
    selected: 'selected',
    today: 'Today',
    yesterday: 'Yesterday',
    tomorrow: 'Tomorrow',
    /** Listedeki yeri: seçenek, menü satırı, sayfa. */
    position: (index: number, count: number) => `${index} of ${count}`,
  },

  // Yazı ve düzen
  AvatarGroup: {
    /** "+3" yazısının okunuşu. */
    more: (count: number) => `${num(count)} more ${plural(count, 'person', 'people')}`,
  },
  Logo: { alt: 'TofyGo' },
  SplitView: {
    back: (list: string) => `Back to ${list}`,
  },

  // Eylem
  Chip: {
    remove: (label: string) => `Remove ${label}`,
  },
  Link: {
    external: 'opens outside TofyGo',
    newTab: 'opens in a new tab',
  },
  PullToRefresh: {
    pull: 'Pull to refresh',
    release: 'Let go to refresh',
    loading: 'Refreshing',
    done: 'Up to date',
  },
  Toolbar: { more: 'More actions' },

  // Form
  TextField: {
    clear: 'Clear',
    /** Sınırı olan alanda kalan yer. Textarea da bunu kullanır. */
    charactersLeft: (count: number) => (count <= 0 ? 'The field is full.' : `${counted(count, 'character', 'characters')} left`),
  },
  SearchField: {
    submit: 'Search',
    clear: 'Clear search',
    loading: 'Searching…',
    results: (count: number) => counted(count, 'result', 'results'),
    empty: 'No match. Try a shorter word.',
  },
  /** Azalt ve artır sözlerini Slider ve RangeSlider da kullanır. */
  NumberInput: {
    decrease: (label: string) => `Decrease: ${label}`,
    increase: (label: string) => `Increase: ${label}`,
    between: (min: string, max: string) => `Between ${min} and ${max}`,
    atLeast: (min: string) => `At least ${min}`,
    atMost: (max: string) => `At most ${max}`,
  },
  RangeSlider: {
    start: 'From',
    end: 'To',
    value: (start: string, end: string) => `${start} to ${end}`,
  },
  Select: { placeholder: 'Pick one' },
  Combobox: {
    open: 'Open the list',
    clear: 'Clear',
    loading: 'Loading the list',
    results: (count: number) => counted(count, 'result', 'results'),
    empty: 'No match. Try fewer letters.',
  },
  Calendar: {
    previousMonth: 'Previous month',
    nextMonth: 'Next month',
    day: 'Day',
    month: 'Month',
    year: 'Year',
    unavailable: 'This day is not available.',
  },
  DatePicker: {
    open: 'Open the calendar',
    clear: 'Clear the date',
    format: 'MM/DD/YYYY',
    invalid: 'Enter the date as MM/DD/YYYY.',
    tooEarly: (day: string) => `Choose ${day} or later.`,
    tooLate: (day: string) => `Choose ${day} or earlier.`,
  },
  TimePicker: {
    open: 'Open the list of times',
    clear: 'Clear the time',
    format: 'HH:MM',
    invalid: 'Enter the time as 18:30.',
    tooEarly: (time: string) => `Choose ${time} or later.`,
    tooLate: (time: string) => `Choose ${time} or earlier.`,
  },
  FileUpload: {
    choose: 'Choose a file',
    chooseMany: 'Choose files',
    drop: 'or drop it here',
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
    stopped: (name: string) => `${name} stopped halfway. Try again.`,
    retry: (name: string) => `Try again: ${name}`,
    remove: (name: string) => `Remove ${name}`,
  },
  PasswordField: {
    show: 'Show password',
    hide: 'Hide password',
    shown: 'The password is visible.',
    hidden: 'The password is hidden.',
    ruleMet: 'done',
    ruleNotMet: 'not yet',
  },
  PinInput: {
    digits: (length: number) => `${length} digits`,
    letters: (length: number) => `${length} letters or digits`,
    filled: (count: number, length: number) => `${count} of ${length}`,
  },
  TagInput: {
    hint: 'Press Enter after each one.',
    added: (tags: readonly string[]) => `Added: ${tags.join(', ')}`,
    removed: (tags: readonly string[]) => `Removed: ${tags.join(', ')}`,
    duplicate: (tags: readonly string[]) => `Already on the list: ${tags.join(', ')}`,
    full: (max: number) => `You can add up to ${num(max)}.`,
    remove: (tag: string) => `Remove ${tag}`,
  },
  LanguageSwitch: { label: 'Language' },
  ThemeSwitch: { label: 'Theme', light: 'Light', dark: 'Dark', auto: 'Automatic' },
  NumberPad: { delete: 'Delete', submit: 'Check', empty: 'Empty' },

  // Gezinme
  /** Menünün adı. SideNavigation da bunu kullanır. */
  NavigationBar: { label: 'Main' },
  SideNavigation: { collapse: 'Make the menu narrow', expand: 'Make the menu wide' },
  Breadcrumbs: {
    label: 'Where you are',
    backTo: (page: string) => `Back to ${page}`,
    more: 'Show the pages in between',
  },
  Pagination: {
    label: (label: string) => `${label}: pages`,
    previous: 'Previous page',
    next: 'Next page',
    page: (page: number) => `Page ${page}`,
    current: (page: number, count: number) => `Page ${page} of ${count}`,
    /** Dar kapta görünen yazı. */
    short: (page: number, count: number) => `${page} / ${count}`,
  },
  Stepper: {
    position: (step: number, count: number) => `Step ${step} of ${count}`,
    done: 'Done',
    current: 'You are here',
    ahead: 'Later',
  },
  SkipLink: { content: 'Skip to content' },

  // Açılır katman
  Sheet: { handle: 'Drag down to close' },
  Toast: { region: 'Messages' },
  /** İkonun okunuşu. Banner ve Toast da bunu kullanır. */
  Alert: { info: 'Note', correct: 'Done', 'not-yet': 'Not yet', critical: 'Important' },
  Tooltip: { label: 'More info' },

  // Veri ve içerik
  Carousel: {
    role: 'carousel',
    slide: 'slide',
    go: (label: string) => `Go to ${label}`,
  },
  ProgressBar: {
    value: (value: string, max: string) => `${value} of ${max}`,
    /** Çubuğun yanında görünen yazı. */
    short: (value: string, max: string) => `${value} / ${max}`,
    unknown: 'In progress',
  },
  DescriptionList: { empty: 'Not added yet' },
  Table: {
    selectAll: 'Select all rows',
    select: (row: string) => `Select ${row}`,
    selected: (count: number) => `${counted(count, 'row', 'rows')} selected`,
    sort: 'Sort by',
    sortBy: (column: string) => `Sort by ${column}`,
    ascending: (column: string) => `${column}, ascending order`,
    descending: (column: string) => `${column}, descending order`,
    loading: 'Loading the table',
    empty: 'No rows yet.',
  },
  AudioPlayer: {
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
  },
  VideoPlayer: {
    play: 'Play',
    pause: 'Pause',
    again: 'Watch again',
    loading: 'The video is coming…',
    error: 'No video right now. Try again.',
    position: 'Position',
    time: (current: string, total: string) => `${current} of ${total}`,
    soundOff: 'Turn the sound off',
    soundOn: 'Turn the sound on',
    captions: 'Captions',
    captionsOff: 'Off',
    fullScreen: 'Full screen',
    exitFullScreen: 'Leave full screen',
  },

  // Soru
  QuestionHeader: {
    listen: 'Listen to the question',
    position: (question: number, count: number) => `Question ${question} of ${count}`,
  },
  ProcessFrames: {
    step: (step: number) => `Step ${step}`,
    /** Sıralamada numara görünmez; yeri yalnızca ekran okuyucu söyler. */
    place: (place: number, count: number) => `Place ${place} of ${count}`,
    moved: (frame: string, place: number, count: number) => `Place ${place} of ${count}: ${frame}`,
    earlier: (frame: string) => `Move earlier: ${frame}`,
    later: (frame: string) => `Move later: ${frame}`,
    correct: 'In place',
    'not-yet': 'Not yet',
  },
  AnswerGroup: { keyboard: 'Use arrow keys to move, Space to answer.' },
  /** Şıkkın üstünde görünen durum kelimesi. Renk tek başına anlam taşımaz. */
  AnswerOption: { selected: 'Checking…', correct: 'Yes', 'not-yet': 'Not yet', revealed: 'This one', disabled: 'Tried' },
  /** Çubuğun sözü `[kind]`, butonu `[kind-action]`. */
  FeedbackBar: {
    correct: 'Yes! That’s the one.',
    'not-yet': 'Not yet. Listen once more.',
    hint: 'Let’s look at it together.',
    revealed: 'This is the one.',
    'correct-action': 'Next',
    'not-yet-action': 'Listen',
    'hint-action': 'Show a hint',
    'revealed-action': 'Next',
  },
  HintButton: { show: 'Show a hint', hide: 'Hide the hint' },
  LessonProgress: {
    label: 'Questions',
    value: (value: number, total: number) => `${value} of ${total}`,
    /** Çubuğun yanında görünen yazı. Yüzde yazılmaz. */
    short: (value: number, total: number) => `${value} / ${total}`,
  },

  // Ses ve konuşma
  AudioButton: {
    play: 'Listen',
    playText: (text: string) => `Listen: ${text}`,
    again: 'Listen again',
    slow: 'Listen slowly',
    stop: 'Stop',
    loading: 'The sound is coming…',
    error: 'No sound right now. Try again.',
  },
  /** Butonun altındaki söz konuşmanın hâline göre değişir: `[phase]`. */
  SpeakButton: {
    idle: 'Tap and speak',
    asking: 'One moment…',
    listening: 'I’m listening.',
    processing: 'One moment…',
    heard: 'I heard you.',
    'not-heard': 'Let’s say it once more.',
    denied: 'The microphone is off. Let’s listen instead.',
    unavailable: 'Speaking is not ready here. Let’s listen.',
    start: (text: string) => `Tap and say: ${text}`,
    stop: 'Tap when you finish',
    skip: 'Listen instead',
    help: 'A grown-up can turn it on.',
  },

  // Oyun
  WordCard: { selected: 'Picked', correct: 'Yes', 'not-yet': 'Not yet' },
  FlashCard: { flip: 'Turn the card', front: 'Front side', back: 'Back side' },
  MemoryTile: {
    position: (card: number, count: number) => `Card ${card} of ${count}`,
    hidden: (position: string) => `${position}, closed`,
    flipped: (text: string, position: string) => `${text}, ${position}`,
    matched: (text: string) => `${text}, pair found`,
    'not-yet': 'Not a pair yet.',
    done: 'You found all the pairs.',
  },
  MatchPair: {
    left: 'Left side',
    right: 'Right side',
    selected: (text: string) => `Picked: ${text}. Now pick its pair.`,
    matched: (text: string) => `${text}: pair found.`,
    'not-yet': 'Not a pair yet.',
    done: 'You found all the pairs.',
  },
  LetterTile: {
    letter: (letter: string) => `Letter ${letter}`,
    position: (letter: number, count: number) => `Letter ${letter} of ${count}`,
    placed: 'in the word',
    correct: 'in place',
    'not-yet': 'not yet',
  },
  SpellRow: {
    word: 'Your word',
    tray: 'Letters',
    empty: 'empty',
    takeBack: 'Take back',
    takeBackLetter: (letter: string) => `Take back ${letter}`,
    /** Süre ileri sayar. */
    time: (time: string) => `Time: ${time}`,
    correct: 'Yes! That’s the word.',
    'not-yet': 'Not yet. The right letters stay.',
  },
  HiddenObject: {
    find: (object: string) => `Find the ${object}.`,
    found: (object: string) => `You found the ${object}.`,
    hint: (object: string) => `Look here for the ${object}.`,
    list: 'Things to find',
    remaining: (count: number) => `${count} to find`,
    done: 'You found them all.',
  },
  GameCard: { done: 'Done' },

  // Yolculuk
  PawProgress: {
    reading: 'Reading',
    listening: 'Listening',
    speaking: 'Speaking',
    writing: 'Writing',
    /** Dört parmağın tek cümlede okunuşu. */
    summary: (done: readonly PawSkill[], city?: string) => {
      const next = pawSkills.filter((skill) => !done.includes(skill));
      const parts = [done.length > 0 ? `${joinList(done, 'en')} done` : '', next.length > 0 ? `${joinList(next, 'en')} next` : ''];
      return `${city === undefined ? '' : `${city}. `}${capitalize(parts.filter(Boolean).join(', '), 'en')}.`;
    },
  },
  TaskStars: {
    stars: (count: number) => counted(count, 'star', 'stars'),
  },
  Stamp: {
    stamped: (city: string) => `${city} stamp`,
    empty: (city: string) => `A space for the ${city} stamp`,
    /** Damga basıldığı an duyurulur. */
    pressed: (city: string) => `${city} is in your passport.`,
  },
  PassportPage: {
    count: (count: number) => counted(count, 'stamp', 'stamps'),
    empty: 'No stamps yet. Where first?',
  },
  /** Durağın okunuşu, hâline göre: `[status](city)`. */
  JourneyMap: {
    done: (city: string) => `${city}, visited`,
    current: (city: string) => `${city}, you are here`,
    next: (city: string) => `${city}, next stop`,
    ahead: (city: string) => `${city}, later on the road`,
    arrived: (city: string) => `You are in ${city}.`,
  },
  CityWindow: {
    /** Pencerede görünen: dört parmakta şehrin dört saati. */
    view: (city: string) => `${city}, from morning to evening.`,
  },
  VisitedDays: {
    total: (count: number) => (count <= 0 ? 'Ready for day one.' : `${counted(count, 'day', 'days')} on the road`),
    week: 'This week',
    /** Gelinen gün. Gelinmeyen günde yalnızca günün adı okunur. */
    visited: (day: string) => `${day}, paw print`,
    today: (day: string) => `${day}, today`,
    todayVisited: (day: string) => `${day}, today, paw print`,
  },
  InkCounter: {
    value: (count: number) => counted(count, 'ink drop', 'ink drops'),
    gained: (count: number, total: number) => `${num(count)} more ink ${plural(count, 'drop', 'drops')}. ${num(total)} in all.`,
  },

  // Tofy
  /** Tofy'nin duruşu, tek cümle: `[motion]`. */
  TofyStage: {
    hello: 'Tofy smiles and waves.',
    'peek-in': 'Tofy peeks over the edge.',
    breathe: 'Tofy stands and smiles.',
    listen: 'Tofy holds a paw to one ear.',
    speak: 'Tofy is talking, paws open.',
    point: 'Tofy points to one side.',
    correct: 'Tofy smiles with joy.',
    'not-yet': 'Tofy holds out a paw, smiling.',
    think: 'Tofy thinks, paw on the chin.',
    found: 'Tofy looks surprised and happy.',
    stamp: 'Tofy presses a yellow paw print.',
    'high-five': 'Tofy holds up a paw to high-five.',
    jump: 'Tofy jumps with both paws up.',
    walk: 'Tofy is walking.',
    'pass-by': 'Tofy walks past, leaving paw prints.',
    rest: 'Tofy sits and rests, eyes closed.',
    /** Dokununca selam veren Tofy'nin buton adı. */
    greet: 'Say hi to Tofy',
  },
  SpeechBubble: { says: 'Tofy says:' },
  Celebration: {
    action: 'Continue',
    ink: (count: number) => `${num(count)} more ink ${plural(count, 'drop', 'drops')}`,
  },

  // Durum
  LoadingPaws: { title: 'Packing…', long: 'Still packing. You can wait or go back.' },
  OfflineState: { title: 'No internet right now.', retry: 'Try again', retrying: 'Looking for the internet…' },
  DayDone: { day: 'That’s all for today!', break: 'Time for a break.', action: 'Bye, Tofy' },
  ParentGate: {
    title: 'Ask a grown-up',
    description: 'This part is for grown-ups.',
    question: (a: number, b: number) => `What is ${a} × ${b}?`,
    answer: 'Answer',
    submit: 'Continue',
    'not-yet': 'Not yet. Here is a new question.',
    close: 'Go back',
  },

  // Rapor
  ReportCard: { nextStep: 'Next step', loading: 'Loading the report', empty: 'The report starts after the first lesson.' },
  ReportBars: { loading: 'Loading the numbers', empty: 'The bars start after the first lesson.' },
};

/** Hazır metinlerin tipi. Her dil aynı anahtarları taşır. */
export type Messages = typeof enMessages;
