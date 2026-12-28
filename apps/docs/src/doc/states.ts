/**
 * Hâl sırası: duran, üzerinde, basılı, odaklı, kapalı ve bekleyen hâller yan yana, duran görüntüyle.
 * Hâl gerçekten yaşanmaz, bileşenin kendi stili çağrılır. Bu yüzden sıra, bileşenin çizdiğinden farklı bir şey gösteremez.
 */
export interface StateRow {
  /** Hâlin uygulandığı parça. Verilmezse örnekteki ilk basılan öğe. */
  target?: string;
  /** Bileşen dar yerde başka bir biçime geçiyor ve `target` orada çizilmiyorsa basılan parça. */
  narrow?: string;
  /** Klavye odağının durduğu öğe. Verilmezse parçanın kendisi ya da içindeki ilk durak. */
  focus?: string;
  /** Verilmezse ilk hikâye. */
  story?: string;
  /** Çok parçalı bileşenin tanındığı en (px). Hücre bundan dar açılmaz: bileşen bütün eniyle durur, uzunsa yalnızca boyu kesilir. */
  close?: number;
  /** Bütünüyle basılan büyük çizimin eni (px). Kesilmez: dar hücrede küçülür, telefonda bileşen kendi dar hâlini çizer. */
  whole?: number;
  /** Odak gelince bileşenin kendisinin işaretlediği parça: imlecin durduğu kutu. */
  active?: string;
  /** Bekleyen hâlin ek verisi: tablo beklediğini yalnızca satırı yokken çizer. */
  waiting?: Record<string, unknown>;
  /** Tablonun her hücresinde geçerli prop'lar. Bileşenin dışında duran karakter kapatılır: hücreler yan yanadır, karakter tektir. */
  args?: Record<string, unknown>;
  /** Yazı alanı: basılı hâli yoktur. */
  field?: true;
}

const field: StateRow = { target: '.ds-field__box', focus: '.ds-field__control', field: true };
const slider: StateRow = { target: '.ds-slider__rail', focus: '.ds-slider__input' };
/** Kendisi basılan bileşenler ve yazı alanları. Eksik kalanı `docs-check` söyler. */
export const stateRows: Record<string, StateRow> = {
  Accordion: {},
  ActivityRow: { story: 'Pressable' },
  AnswerGroup: {},
  AnswerOption: {},
  AudioButton: {},
  AudioPlayer: { target: '.ds-play-button', close: 320 },
  Breadcrumbs: {},
  Button: {},
  Calendar: { target: '.ds-calendar__day.ds-press:not([aria-disabled="true"], [data-outside])', close: 336 },
  Card: { story: 'Pressable' },
  Checkbox: {},
  CheckboxGroup: { close: 240 },
  ChildRow: {},
  Chip: {},
  CityWindow: { whole: 480 },
  Collapsible: {},
  Combobox: field,
  CopyButton: {},
  DatePicker: field,
  DateRangePicker: field,
  ErrorSummary: { target: '.ds-error-summary__row', close: 320 },
  FileUpload: {},
  FilterBar: { close: 640 },
  FlashCard: {},
  GameCard: {},
  HiddenObject: { target: '.ds-hidden-object__item:not([aria-current])', close: 320 },
  HintButton: {},
  IconButton: {},
  JourneyMap: { story: 'GoingBack', close: 320 },
  LanguageSwitch: { target: '.ds-segmented-control__segment:not([data-selected])' },
  LetterTile: {},
  Link: { target: '.ds-link' },
  ListItem: {},
  MatchPair: { close: 320 },
  MemoryTile: {},
  NavigationBar: { target: '.ds-navigation__item:not([aria-current])' },
  MultiSelect: field,
  NumberInput: field,
  NumberPad: { close: 280 },
  Pagination: { target: '.ds-pagination__page:not([aria-current])', narrow: '.ds-icon-button', close: 600 },
  PassportPage: { story: 'Pressable', close: 320 },
  PasswordField: field,
  PinInput: { target: '.ds-pin-input', active: '.ds-pin-input__cell', field: true },
  RadioGroup: { close: 240 },
  RangeSlider: slider,
  ReportBars: { story: 'Selecting', target: '.ds-report-bars__press:not([aria-pressed="true"])', close: 320 },
  SearchField: field,
  SegmentedControl: { target: '.ds-segmented-control__segment:not([data-selected])' },
  Select: field,
  SideNavigation: { target: '.ds-navigation__item:not([aria-current])', close: 240 },
  Slider: slider,
  SpeakButton: { args: { character: false } },
  SpellRow: { target: '.ds-spell-row__tray .ds-letter', close: 320 },
  Switch: {},
  Table: { target: '.ds-table__sort', close: 640, waiting: { rows: [] } },
  Tabs: { target: '.ds-tabs__tab:not([aria-selected="true"])' },
  TagInput: field,
  TextField: field,
  Textarea: field,
  ThemeSwitch: { target: '.ds-segmented-control__segment:not([data-selected])' },
  TimePicker: field,
  ToggleButton: {},
  Toolbar: { target: '.ds-toolbar__tool:not([aria-pressed="true"])' },
  WordCard: { story: 'Pressable' },
};

/**
 * Adından bulunmayan durumların hikâyesi: `value` ile verilen seçim, kendiliğinden olan an, sürüklenen parça.
 * Matristeki bir durum hikâyelerde geçmiyorsa ve burada da yazmıyorsa `docs-check` durur.
 */
export const stateStories: Record<string, Record<string, string>> = {
  AppOpening: { playing: 'Default' },
  Accordion: { open: 'Default' },
  AlertDialog: { closing: 'Default' },
  AnswerGroup: { idle: 'List', correct: 'WithFeedback', 'not-yet': 'WithFeedback', revealed: 'WithFeedback' },
  AudioPlayer: { paused: 'Default', loading: 'BeforeSound', disabled: 'BeforeSound' },
  Avatar: { empty: 'Unnamed' },
  Banner: { closing: 'OnPage' },
  Calendar: { disabled: 'Unavailable', selected: 'Default', today: 'Default' },
  Carousel: { dragging: 'Default' },
  Celebration: { skipped: 'Playable' },
  CharacterStage: { idle: 'Interactive', loading: 'Hello', playing: 'Hello', still: 'Paused' },
  CoachMark: { closing: 'Default' },
  Collapsible: { closing: 'Default' },
  Combobox: { filled: 'Chosen', empty: 'Open' },
  ContextMenu: { open: 'Default', disabled: 'Default', danger: 'Default' },
  DatePicker: { filled: 'Default' },
  DateRangePicker: { filled: 'Default' },
  DescriptionList: { empty: 'Overview' },
  Dialog: { closing: 'Default' },
  ErrorSummary: { danger: 'Default' },
  FileUpload: { dragging: 'Default', filled: 'WithFiles' },
  FoldCard: { closing: 'Default' },
  HiddenObject: { hint: 'Default', found: 'Default' },
  HintButton: { revealed: 'Open' },
  Image: { loading: 'Default', empty: 'Missing' },
  InkCounter: { increasing: 'Growing' },
  JourneyMap: { done: 'Default', next: 'Default' },
  LanguageSwitch: { selected: 'Default', open: 'Many' },
  LearningImage: { loading: 'Default' },
  LessonProgress: { done: 'Moving' },
  Link: { visited: 'External' },
  LoadingState: { waiting: 'Default' },
  MatchPair: { selected: 'Default', correct: 'Default', 'not-yet': 'Default' },
  NavigationBar: { selected: 'Default' },
  MultiSelect: { filled: 'Chosen', selected: 'Chosen' },
  NumberInput: { filled: 'Default' },
  NumberPad: { filled: 'Default' },
  Pagination: { selected: 'Default' },
  ParentGate: { 'not-yet': 'Open' },
  PassportPage: { empty: 'Default' },
  PasswordField: { filled: 'Default', revealed: 'Default' },
  PinInput: { filled: 'Letters' },
  Popover: { closing: 'Default' },
  ProcessFrames: { selected: 'Ordering', dragging: 'Ordering', correct: 'Checked', 'not-yet': 'Checked' },
  ProgressBar: { indeterminate: 'Unknown', done: 'Filling' },
  PullToRefresh: { pulling: 'Default', loading: 'Refreshing' },
  RadioGroup: { checked: 'Default' },
  RangeSlider: { dragging: 'Default' },
  ScreenTransition: { entering: 'Default', leaving: 'Default' },
  SegmentedControl: { selected: 'Default' },
  Select: { filled: 'Chosen' },
  Sheet: { dragging: 'Default', closing: 'Default' },
  SideNavigation: { selected: 'Default' },
  Skeleton: { loading: 'Default' },
  SkillProgress: { '0-4 parmak': 'Overview', done: 'Filling' },
  Slider: { dragging: 'Default' },
  SpellRow: { empty: 'Default', filled: 'Default', correct: 'Default', 'not-yet': 'Default' },
  Spinner: { loading: 'Default' },
  Stamp: { stamped: 'Default' },
  SwipeActions: { open: 'Default' },
  Switch: { checked: 'Default' },
  Tabs: { selected: 'Default' },
  TagInput: { open: 'Suggestions' },
  TaskStars: { '1-4 yıldız': 'Overview' },
  TextField: { filled: 'Correct' },
  ThemeSwitch: { selected: 'Default' },
  TimePicker: { filled: 'Default' },
  Toast: { closing: 'Live' },
  Tooltip: { open: 'Default' },
  VideoPlayer: { paused: 'Default', loading: 'Default' },
  VisitedDays: { empty: 'DayOne' },
  Waveform: { idle: 'Default' },
};

export const stateNames = { rest: 'Duran', hover: 'Üzerinde', pressed: 'Basılı', focused: 'Odaklı', disabled: 'Kapalı', loading: 'Bekleyen' } as const;
export type StateName = keyof typeof stateNames;

const pseudo = { ':hover': 'hover', ':active': 'pressed', ':focus-visible': 'focused' };
/** `.ds-button:hover` → `.ds-button[data-doc-state='hover']`. Hâli olmayan ya da hâlin yokluğuna bakan kuralda `null`. */
export function forced(selector: string): string | null {
  if (!/\.ds-|class\^='ds-|class\^="ds-/.test(selector) || !/:(?:hover|active|focus-visible)/.test(selector) || /:not\((?:[^()]|\([^()]*\))*:(?:hover|active|focus-visible)/.test(selector)) return null;
  return selector.replace(/:(?:hover|active|focus-visible)/g, (name) => `[data-doc-state='${pseudo[name as keyof typeof pseudo]}']`);
}
