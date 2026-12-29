/** Örnek ekranın ilk karesinde görünmeyen parçaya giden yol. Yolu yazılmayan parça ilk karede aranır. */
export interface Way {
  /** Yeri kendi sınıfı değilse: alanların kökü ortaktır, onay kutusunun basma alanı yanındaki yazıya değer. */
  at?: string;
  /** Yalnızca bu ekranda aranır. */
  screen?: string;
  /** Ekranın ilk hâlinde değilse hangi hâlinde? Hikâyenin adıdır: `first-open`. */
  story?: string;
  /** Sırayla basılacaklar: butonun yazısı ya da `.sınıf`. */
  press?: readonly string[];
  /** Yalnızca geniş pencerede çizilir. */
  wide?: true;
  /** Birkaç saniye durup gider: ekranda aranmaz, yalnızca zamanı yazar. */
  brief?: true;
  /** Ne zaman görünür? Altyazıda yazar. */
  when?: string;
}

/** Çubuğun butonu: yazısı dille değişir. */
const go = '.ds-feedback-bar button';
const solved = ['A school trip', go, 'At nine', go, 'A hat', go];
const missed = ['A science fair', go, 'A sports game', go];
/** Aile hesabının son adımı kurulu bir taslakla açılır, geri ok ikinci adıma döner. */
const week = ['.ds-page-header button'];
const quiet = [...week, 'Show quiet hours'];

export const ways: Readonly<Record<string, Way>> = {
  Accordion: { screen: 'FamilyAccount', when: 'Kurulumun son adımında, ebeveynin sorularını taşır.' },
  ActionBar: { screen: 'TeacherPanel' },
  ActivityRow: { at: '.ds-list-item' },
  Alert: { screen: 'Settings', press: ['Delete the map', 'Delete the map'], when: 'Harita silinince gelir.' },
  AlertDialog: { screen: 'Settings', press: ['Delete the map'], when: 'Harita silinmeden önce sorar.' },
  AppOpening: { screen: 'Games', story: 'first-open', brief: true, when: 'Uygulama açılırken bir saniye görünür.' },
  AspectRatio: { screen: 'Games', wide: true, when: 'Resmi olmayan öykünün kapağıdır.' },
  AudioPlayer: { screen: 'Games', press: ['.ds-carousel__slide .ds-card__press'], when: 'Rafta bir öyküye basınca açılır.' },
  AvatarGroup: { wide: true, when: 'Geniş ekranda, sınıfın adının altında durur.' },
  Badge: { wide: true, when: 'Seçilen çocuğun kartında, adının altında durur.' },
  ButtonGroup: { wide: true, when: 'Seçilen çocuğun kartında, sıradaki çocuğa geçirir.' },
  Calendar: { press: ['Tasks'], wide: true, when: 'Geniş ekranda, “Tasks” sekmesinde durur.' },
  Celebration: { press: solved, when: 'Son sorudan sonra gelir.' },
  Checkbox: { at: '.ds-checkbox .ds-choice-box' },
  CheckboxGroup: { at: '.ds-field:has(.ds-choice [type=checkbox])', screen: 'FamilyAccount', story: 'last-step', press: week, when: 'Hesap kurulurken, öğrenme günlerinde durur.' },
  ChildRow: { at: '.ds-list-item:has(.ds-avatar)' },
  Chip: { screen: 'FamilyReport', press: ['The school trip'], when: 'Göreve basınca açılan panelde durur.' },
  CityWindow: { screen: 'Passport', press: ['Today'], wide: true, when: 'Geniş ekranda, “Today” sayfasında durur.' },
  CoachMark: { screen: 'ClassPage', story: 'first-visit', when: 'Sınıf ilk kez açılınca gelir.' },
  Collapsible: { screen: 'FamilyAccount', story: 'last-step', press: week, when: 'Hesap kurulurken, hazır gelen ayarları açar.' },
  Combobox: { at: '.ds-field:has(.ds-combobox__open)', screen: 'FamilyAccount', story: 'last-step', press: quiet, when: '“Show quiet hours” açılınca görünür.' },
  CopyButton: { press: ['Invite'], when: '“Invite” penceresinde durur.' },
  DatePicker: { press: ['Tasks'], when: 'Telefonda, “Tasks” sekmesinde durur.' },
  DayDone: { at: '.ds-state-screen', press: ['Finish the day'], when: '“Finish the day” butonuna basınca gelir.' },
  DescriptionList: { wide: true, when: 'Seçilen çocuğun kartında durur.' },
  Dialog: { press: ['Give a task'], when: 'Görev verirken açılır.' },
  Divider: { press: ['Invite'], when: '“Invite” penceresinde iki okuru ayırır.' },
  DropdownMenu: { at: '.ds-menu', press: ['.ds-icon-button[aria-haspopup="menu"]'], wide: true, when: 'Yazıcı butonuna basınca açılır.' },
  EmptyState: { screen: 'TeacherPanel', story: 'new-class', press: ['Report'], when: 'Yeni sınıfta, ilk dersten önce “Report” sekmesinde durur.' },
  ErrorSummary: { press: ['Save the class'], when: 'Eksik formu kaydederken gelir.' },
  FieldMessage: { screen: 'FamilyAccount', story: 'last-step', press: [...week, '.ds-safe-area-screen:has(.ds-collapsible) .ds-page-header button'], when: 'Doğrulanmış adrese geri dönülünce yazar.' },
  Fieldset: { screen: 'FamilyAccount', story: 'offline', when: 'Kurulumun ilk adımında durur.' },
  FileUpload: { press: ['Files'], when: '“Files” sekmesinde durur.' },
  FlashCard: { screen: 'Games', press: ['Flashcards'], when: '“Flashcards” oyununda durur.' },
  FoldCard: { screen: 'ClassForm', story: 'saved', when: 'Sınıf kaydedilince form buraya katlanır, altında katılma kodu durur.' },
  Footer: { screen: 'FamilyAccount', story: 'web-page', when: 'Web sitesinde sayfanın sonunda durur.' },
  Grid: { press: ['Tasks'], wide: true, when: '“Tasks” sekmesinde takvimi ve iki kartı dizer.' },
  HiddenObject: { screen: 'Games', press: ['Hidden Objects'], when: '“Hidden Objects” oyununda durur.' },
  HintButton: { press: missed, when: 'İkinci yanlıştan sonra gelir.' },
  HintText: { screen: 'FamilyAccount', story: 'offline', when: 'Kurulumun ilk adımında durur.' },
  Indicator: { press: ['Tasks'], when: 'Yeni cevap gelince “Who finished” butonunun yanında durur.' },
  JourneyMap: { press: ['Journey'], when: '“Journey” sayfasında durur.' },
  KeyboardAwareForm: { screen: 'FamilyAccount', story: 'with-keyboard', brief: true, when: 'Telefon uygulamasında kurulum adımlarını sarar.' },
  Label: { screen: 'FamilyAccount', story: 'last-step', press: week, when: 'Hesap kurulurken, çocuğun resmini seçtiren alanın adıdır.' },
  LanguageSwitch: { at: '.ds-segmented-control:has([lang])', screen: 'FamilyAccount', story: 'last-step', when: 'Kurulumun son adımında durur.' },
  LearningImage: { screen: 'Passport', press: ['Today'], when: '“Today” sayfasında durur.' },
  LetterTile: { at: '.ds-letter', screen: 'Games', press: ['Spell Sprint'], when: '“Spell Sprint” oyununun harfleridir.' },
  Link: { screen: 'FamilyAccount', story: 'last-step', when: 'Kurulumun son adımında, gizlilik yazısına götürür.' },
  LoadingState: { screen: 'Games', story: 'loading', when: 'Oyun bir saniyede gelmezse görünür.' },
  Logo: { screen: 'Passport', wide: true, when: 'Geniş ekranın menüsünde durur.' },
  MatchPair: { screen: 'Games', press: ['Match the Words'], when: '“Match the Words” oyununda durur.' },
  MemoryTile: { screen: 'Games', press: ['Memory Game'], when: '“Memory Game” oyununda durur.' },
  MultiSelect: { at: '.ds-field:has(.ds-option-value[aria-hidden])' },
  NumberInput: { at: '.ds-field:has(> .ds-number-input)', screen: 'FamilyAccount', story: 'last-step', when: 'Kurulumun son adımında durur.' },
  NumberPad: { screen: 'FamilyAccount', press: ['Start'], when: 'Ebeveyn kapısının içinde durur.' },
  OfflineState: { screen: 'Games', story: 'offline', when: 'Bağlantı yoksa oyunun yerinde durur.' },
  ParentGate: { screen: 'FamilyAccount', press: ['Start'], when: '“Start” butonuna basınca sorar.' },
  PagePreview: { press: ['To print'], when: '“To print” sayfasında, basılacak kâğıtların ilk yüzüdür.' },
  PassportPage: { screen: 'Passport', story: 'stamped', when: 'Yeni damga yokken pasaportta durur.' },
  PasswordField: { at: 'div:has(> .ds-password-field__rules)', screen: 'FamilyAccount', story: 'offline', when: 'Kurulumun ilk adımında durur.' },
  PinInput: { screen: 'FamilyAccount', story: 'offline', press: ['Send me a code', 'Send me a code'], when: 'Kod gönderilince gelir.' },
  Popover: { press: ['Tasks', 'Who finished'], wide: true, when: '“Who finished” butonuna basınca açılır.' },
  ProcessFrames: { screen: 'Games', press: ['Story Order'], when: '“Story Order” oyununda durur.' },
  ProgressBar: { screen: 'Games', press: ['Memory Game'], when: 'Oyunların üstünde durur.' },
  PullToRefresh: { screen: 'FamilyReport', story: 'refreshed', brief: true, when: 'Telefon uygulamasında rapor aşağı çekilince yenilenir.' },
  QRCode: { press: ['Invite'], when: '“Invite” penceresinde durur.' },
  RadioGroup: { at: '.ds-field:has(.ds-choice [type=radio])', screen: 'FamilyAccount', story: 'last-step', press: week, when: 'Hesap kurulurken, çocuğun düzeyini sorar.' },
  RangeSlider: { at: '.ds-slider:has([type=range] ~ [type=range])', screen: 'FamilyAccount', story: 'last-step', press: quiet, when: '“Show quiet hours” açılınca görünür.' },
  ReportCard: { press: ['Report'], wide: true, when: 'Geniş ekranda, “Report” sayfasında, seçilen soru türünün yanında durur.' },
  ScrollArea: { press: ['History'], when: '“History” sekmesinde, eski kayıtlarda durur.' },
  SearchField: { at: '.ds-field:has(.ds-search-field__control)' },
  Select: { at: '.ds-field:has(.ds-option-value:not([aria-hidden]))' },
  Sheet: { press: ['The school trip'], when: 'Göreve basınca açılır.' },
  SideNavigation: { wide: true, when: 'Yalnızca geniş ekranda durur.' },
  Skeleton: { screen: 'ClassPage', story: 'loading', when: 'Sınıf yüklenirken görünür.' },
  SkipLink: { screen: 'FamilyAccount', story: 'web-page', brief: true, when: 'Web sitesinde ilk Tab ile görünür.' },
  Slider: { at: '.ds-slider:not(:has([type=range] ~ [type=range]))', screen: 'FamilyAccount', story: 'last-step', press: week, when: 'Hesap kurulurken, günlük süreyi sorar.' },
  SoundWelcome: { screen: 'Games', story: 'first-open', when: 'İlk açılışta, açılış hareketinden sonra gelir.' },
  SpeechBubble: { press: missed, when: 'İkinci yanlıştan sonra, ipucuyla gelir.' },
  SpellRow: { screen: 'Games', press: ['Spell Sprint'], when: '“Spell Sprint” oyununda durur.' },
  Spinner: { screen: 'ClassForm', brief: true, when: 'Sınıf kaydedilirken butonun içinde döner.' },
  SplitView: { wide: true, when: 'Geniş ekranda iki yarı yan yana durur.' },
  StampPress: { screen: 'Passport', when: 'Yeni şehir kazanılınca pasaportta durur.' },
  Stepper: { screen: 'FamilyAccount', story: 'last-step', when: 'Kurulumun üç adımını gösterir.' },
  SwipeActions: { screen: 'ClassPage', story: 'swipe', brief: true, when: 'Telefon uygulamasında satır sola kaydırılınca çıkar.' },
  TagInput: { at: '.ds-field:has(.ds-tag-input)', press: ['Files'], when: '“Files” sekmesinde durur.' },
  TaskStars: { press: solved, when: 'Son sorudan sonra gelir.' },
  Text: { screen: 'DayEnd' },
  Textarea: { at: '.ds-field:has(.ds-textarea__box)' },
  TextField: { at: '.ds-field:has(> .ds-field__box > input)' },
  ThemeSwitch: { at: '.ds-segmented-control:has(.ds-icon)', screen: 'FamilyAccount', story: 'last-step', when: 'Kurulumun son adımında durur.' },
  Timeline: { press: ['History'], when: '“History” sekmesinde durur.' },
  TimePicker: { at: '.ds-field:has(.ds-time-picker__box)', press: ['Remind me once a day'], when: 'Hatırlatma açılınca gelir.' },
  Timestamp: { wide: true, when: 'Seçilen çocuğun kartında durur.' },
  Toast: { brief: true, when: 'Bir iş bitince gelir, birkaç saniye sonra gider.' },
  ToggleButton: { wide: true, when: 'Seçilen çocuğun kartında durur.' },
  Toolbar: { wide: true, when: 'Seçilen çocuğun kartında durur.' },
  Tooltip: { press: ['.ds-description-list .ds-icon-button'], wide: true, when: 'Bilgi butonuna basınca açılır.' },
  VideoPlayer: { screen: 'Games', press: ['.ds-carousel__slide:nth-child(2) .ds-card__press'], when: 'Rafta bir filme basınca açılır.' },
  VisuallyHidden: { screen: 'FamilyAccount', brief: true, when: 'Görünmez: adım değişince ekran okuyucu “Step 2 of 3” duyar.' },
  Waveform: { screen: 'Speaking', brief: true, when: 'Yalnızca çocuk konuşurken görünür.' },
};
