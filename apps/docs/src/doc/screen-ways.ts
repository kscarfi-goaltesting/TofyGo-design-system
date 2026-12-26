/** Örnek ekranın ilk karesinde görünmeyen parçaya giden yol. Yolu yazılmayan parça ilk karede aranır. */
export interface Way {
  /** Yeri kendi sınıfı değilse: alanların kökü ortaktır, onay kutusunun basma alanı yanındaki yazıya değer. */
  at?: string;
  /** Yalnızca bu ekranda aranır. */
  screen?: string;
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

export const ways: Readonly<Record<string, Way>> = {
  ActivityRow: { at: '.ds-list-item' },
  Alert: { screen: 'Settings', press: ['Delete the map', 'Delete the map'], when: 'Harita silinince gelir.' },
  AlertDialog: { screen: 'Settings', press: ['Delete the map'], when: 'Harita silinmeden önce sorar.' },
  Celebration: { press: solved, when: 'Son sorudan sonra gelir.' },
  Checkbox: { at: '.ds-checkbox .ds-choice-box' },
  Chip: { screen: 'FamilyReport', press: ['The school trip'], when: 'Göreve basınca açılan panelde durur.' },
  CityWindow: { screen: 'Passport', press: ['Today'], wide: true, when: 'Geniş ekranda, “Today” sayfasında durur.' },
  DayDone: { at: '.ds-state-screen', press: ['Finish the day'], when: '“Finish the day” butonuna basınca gelir.' },
  Dialog: { press: ['Give a task'], when: 'Görev verirken açılır.' },
  ErrorSummary: { press: ['Save the class'], when: 'Eksik formu kaydederken gelir.' },
  HintButton: { press: missed, when: 'İkinci yanlıştan sonra gelir.' },
  JourneyMap: { press: ['Journey'], when: '“Journey” sayfasında durur.' },
  LearningImage: { press: ['Today'], when: '“Today” sayfasında durur.' },
  Logo: { wide: true, when: 'Geniş ekranın menüsünde durur.' },
  MultiSelect: { at: '.ds-field:has(.ds-option-value[aria-hidden])' },
  ReportCard: { press: ['Report'], when: '“Report” sayfasında durur.' },
  Select: { at: '.ds-field:has(.ds-option-value:not([aria-hidden]))' },
  Sheet: { press: ['The school trip'], when: 'Göreve basınca açılır.' },
  SideNavigation: { wide: true, when: 'Yalnızca geniş ekranda durur.' },
  SpeechBubble: { press: missed, when: 'İkinci yanlıştan sonra, ipucuyla gelir.' },
  Spinner: { screen: 'ClassForm', brief: true, when: 'Sınıf kaydedilirken butonun içinde döner.' },
  TaskStars: { press: solved, when: 'Son sorudan sonra gelir.' },
  Textarea: { at: '.ds-field:has(.ds-textarea__box)' },
  TextField: { at: '.ds-field:has(> .ds-field__box > input)' },
  TimePicker: { at: '.ds-field:has(.ds-time-picker__box)', press: ['Remind me once a day'], when: 'Hatırlatma açılınca gelir.' },
  Toast: { brief: true, when: 'Bir iş bitince gelir, birkaç saniye sonra gider.' },
  Waveform: { screen: 'Speaking', brief: true, when: 'Yalnızca çocuk konuşurken görünür.' },
};

/** Bir ekranın içindeki parça bunları da çizebilir, ama örnek ekranlarda çizmez: menü dar değildir, haber noktası ve beklenen veri yoktur. */
export const unseen: ReadonlySet<string> = new Set(['Indicator', 'Skeleton', 'Tooltip']);
