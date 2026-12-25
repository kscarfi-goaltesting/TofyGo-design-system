/**
 * Hâl sırası: duran, üzerinde, basılı, odaklı, kapalı ve bekleyen hâller yan yana, duran görüntüyle.
 * Hâl gerçekten yaşanmaz, bileşenin kendi stili çağrılır. Bu yüzden sıra, bileşenin çizdiğinden farklı bir şey gösteremez.
 */
export interface StateRow {
  /** Hâlin uygulandığı parça. Verilmezse örnekteki ilk basılan öğe. */
  target?: string;
  /** Klavye odağının durduğu öğe. Verilmezse parçanın kendisi ya da içindeki ilk durak. */
  focus?: string;
  /** Verilmezse ilk hikâye. */
  story?: string;
  /** Çok parçalı bileşen: hücre bütünü değil, parçanın çevresini gösterir. `wide`: geniş ekrandaki dizilişiyle. */
  close?: true | 'wide';
  /** Odak gelince bileşenin kendisinin işaretlediği parça: imlecin durduğu kutu. */
  active?: string;
  /** Yazı alanı: basılı hâli yoktur. */
  field?: true;
}

const field: StateRow = { target: '.ds-field__box', focus: '.ds-field__control', field: true };
const slider: StateRow = { target: '.ds-slider__rail', focus: '.ds-slider__input' };
const close: StateRow = { close: true };
/** Kendisi basılan bileşenler ve yazı alanları. Eksik kalanı `docs-check` söyler. */
export const stateRows: Record<string, StateRow> = {
  Accordion: {},
  ActivityRow: { story: 'Pressable' },
  AnswerGroup: {},
  AnswerOption: {},
  AudioButton: {},
  AudioPlayer: { close: true, target: '.ds-play-button' },
  Breadcrumbs: {},
  Button: {},
  Calendar: { close: true, target: '.ds-calendar__day.ds-press:not([aria-disabled="true"], [data-outside])' },
  Card: { story: 'Pressable' },
  Checkbox: {},
  CheckboxGroup: close,
  ChildRow: {},
  Chip: {},
  CityWindow: { target: '.ds-emblem-window__segment[data-own]', focus: '.ds-city-window', close: 'wide' },
  Collapsible: {},
  Combobox: field,
  DatePicker: field,
  FileUpload: {},
  FlashCard: {},
  GameCard: {},
  HiddenObject: { target: '.ds-hidden-object__item:not([aria-current])', close: true },
  HintButton: {},
  IconButton: {},
  JourneyMap: { story: 'GoingBack', close: true },
  LanguageSwitch: { target: '.ds-segmented-control__segment:not([data-selected])' },
  LetterTile: {},
  Link: { target: '.ds-link' },
  ListItem: {},
  MatchPair: close,
  MemoryTile: {},
  NavigationBar: { target: '.ds-navigation__item:not([aria-current])' },
  NumberInput: field,
  NumberPad: close,
  Pagination: { target: '.ds-pagination__page:not([aria-current])', close: 'wide' },
  PassportPage: { story: 'Pressable', close: true },
  PasswordField: field,
  PinInput: { target: '.ds-pin-input', active: '.ds-pin-input__cell', field: true },
  RadioGroup: close,
  RangeSlider: slider,
  SearchField: field,
  SegmentedControl: { target: '.ds-segmented-control__segment:not([data-selected])' },
  Select: field,
  SideNavigation: { target: '.ds-navigation__item:not([aria-current])', close: true },
  Slider: slider,
  SpeakButton: {},
  SpellRow: { target: '.ds-spell-row__tray .ds-letter', close: true },
  Switch: {},
  Table: { target: '.ds-table__sort', close: 'wide' },
  Tabs: { target: '.ds-tabs__tab:not([aria-selected="true"])' },
  TagInput: field,
  TextField: field,
  Textarea: field,
  ThemeSwitch: { target: '.ds-segmented-control__segment:not([data-selected])' },
  TimePicker: field,
  Toolbar: { target: '.ds-toolbar__tool:not([aria-pressed="true"])' },
  WordCard: { story: 'Pressable' },
};

export const stateNames = { rest: 'Duran', hover: 'Üzerinde', pressed: 'Basılı', focused: 'Odaklı', disabled: 'Kapalı', loading: 'Bekleyen' } as const;
export type StateName = keyof typeof stateNames;

const pseudo = { ':hover': 'hover', ':active': 'pressed', ':focus-visible': 'focused' };
/** `.ds-button:hover` → `.ds-button[data-doc-state='hover']`. Hâli olmayan ya da hâlin yokluğuna bakan kuralda `null`. */
export function forced(selector: string): string | null {
  if (!/\.ds-|class\^='ds-|class\^="ds-/.test(selector) || !/:(?:hover|active|focus-visible)/.test(selector) || /:not\((?:[^()]|\([^()]*\))*:(?:hover|active|focus-visible)/.test(selector)) return null;
  return selector.replace(/:(?:hover|active|focus-visible)/g, (name) => `[data-doc-state='${pseudo[name as keyof typeof pseudo]}']`);
}
