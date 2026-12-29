import type { IconData } from '@ds/icons';

/** Bütün kontrollerin ortak boyları: 32, 40, 48, 56, 64 px. `xs` yalnızca `adult` ekranında kullanılır. */
export const controlSizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const;
export type ControlSize = (typeof controlSizes)[number];

/** Kontrolün köşesi. `pill`: iki ucu yarım daire olan hap. */
export const controlShapes = ['rounded', 'pill'] as const;
export type ControlShape = (typeof controlShapes)[number];

/** Köşesi seçilebilen kontroller. */
export interface ShapedProps {
  /**
   * Köşe biçimi. `pill` iki ucu tam yuvarlak olan haptır. Bir ekranda tek biçim kullanılır, grubun içinde hep grubunki geçerlidir.
   * @default markanın seçtiği biçim
   */
  shape?: ControlShape | undefined;
}

/** Boşluk adları: 0, 8, 16, 24, 32, 48, 64 px. */
export const spaceNames = ['none', 'xs', 'sm', 'md', 'lg', 'xl', '2xl'] as const;
export type SpaceName = (typeof spaceNames)[number];

/** Kabın genişlik basamakları: 480, 600, 840, 1280 px. */
export const breakpointNames = ['sm', 'md', 'lg', 'xl'] as const;
export type BreakpointName = (typeof breakpointNames)[number];

/** Anlam taşıyan renkler. Renk tek başına anlam taşımaz: yanında ikon ya da kelime durur. */
export const messageTones = ['info', 'correct', 'not-yet', 'danger'] as const;
export type MessageTone = (typeof messageTones)[number];

/** Haberin zemini. `tinted` zemini ve kenarı da haberin rengine boyar. */
export const messageVariants = ['neutral', 'tinted'] as const;
export type MessageVariant = (typeof messageVariants)[number];

/** İçeriğin dili. Ekran okuyucu doğru sesle okur. */
export type ContentLanguage = 'en' | 'tr';

/** Yalnızca yazı kabul eden yerler. JSX içinde `{count} words` gibi parçalı yazılabilir. */
export type TextContent = string | number | readonly (string | number)[];

/** Görselin yeri. Web'de adres; native'de adres ya da `require('./cat.png')`. */
export type ImageSource = string | number;

/** Sesin yeri. Web'de adres; native'de adres ya da `require('./cat.mp3')`. */
export type AudioSource = string | number;

/** Videonun yeri. Web'de adres; native'de adres ya da `require('./film.mp4')`. */
export type VideoSource = string | number;

/** `useAudio`'nun verdiği ses. Ekranın kendisi çalar: soru ile çubuktaki "Listen" aynı sesi paylaşır. */
export interface SharedAudio {
  /** Şu an çalıyor. */
  playing: boolean;
  /** Ses geliyor. */
  loading: boolean;
  /** Ses gelmedi. */
  failed: boolean;
  /** Kaldığı yerden çalar. Bitmişse baştan başlar. */
  play: () => void;
  /** Durur, yerini unutmaz. */
  pause: () => void;
  /** Çalıyorsa durur, duruyorsa çalar. */
  toggle: () => void;
  /** Baştan çalar. Hız verilirse o hızla: `replay('slow')`. `SpeakButton`'ın `onSample`'ına olduğu gibi verilir. */
  replay: (speed?: 'normal' | 'slow') => void;
  /** Hızı değiştirir; `audioRates[0]` yavaş dinlemedir. Sesin perdesi değişmez. */
  setRate: (rate: number) => void;
  /** Bulunduğu saniye. Hız değişse de kaydın kendi saniyesidir. */
  position?: number | undefined;
  /** Toplam saniye; daha bilinmiyorsa `null`. */
  duration?: number | null | undefined;
  /** Çalma hızı: 1 olağan, 0,75 yavaş. */
  rate?: number | undefined;
}

/** Her bileşende bulunan prop'lar. */
export interface CommonProps {
  /** Testte bileşeni bulmak için ad. Web'de `data-testid` olur. */
  testID?: string | undefined;
}

/** Görünen yazısı olmayan ya da yazısı yetmeyen parçalar. */
export interface NamedProps {
  /** Ekran okuyucunun söylediği ad. Verilmezse görünen yazı okunur. */
  accessibilityLabel?: string | undefined;
}

/** Form alanının sonucu. `not-yet` çocuğun cevabı, `danger` yetişkinin düzeltmesi gereken hatadır. */
export const fieldStatuses = ['default', 'correct', 'not-yet', 'danger'] as const;
export type FieldStatus = (typeof fieldStatuses)[number];

/** Bütün form alanlarının ortak prop'ları. */
export interface FieldProps extends CommonProps {
  /** Formdaki adı. `Form` hatayı bu ada göre alana götürür; web'de gönderilen değerin de adıdır. */
  name?: string | undefined;
  /** Alanın adı. Hep görünür; kaybolan yer tutucu etiketin yerine geçmez. */
  label: string;
  /** Etiketi görünmez yapar, ekran okuyucuya bırakır. Yalnızca anlamı çevresinden belli olan alanda. */
  hideLabel?: boolean | undefined;
  /** Etiketin altındaki kısa açıklama. Yazmaya başlamadan önce okunur. */
  description?: string | undefined;
  /** Alanın altındaki cümle. `status` ile birlikte sonucu ve ne yapılacağını söyler. */
  message?: string | undefined;
  /**
   * Alanın sonucu. Kenar rengiyle birlikte ikon da değişir. Hata yetişkinde `danger`, çocukta `not-yet` olur.
   * @default 'default'
   */
  status?: FieldStatus | undefined;
  /** Boş bırakılabiliyorsa etiketin yanına "optional" yazar. Zorunlu alan yıldızla işaretlenmez. */
  optional?: boolean | undefined;
  /** Şu an kullanılamıyor. Yazısı okunur kalır. */
  disabled?: boolean | undefined;
  /** Değer okunur ve kopyalanır, değiştirilmez. */
  readOnly?: boolean | undefined;
}

/** Seçenekli alanlarda bir seçenek. */
export interface ChoiceOption {
  /** Seçilince `onChange` ile gelen değer. */
  value: string;
  /** Ekranda görünen ad. */
  label: string;
  /** Adın altındaki kısa açıklama. */
  description?: string | undefined;
  /** Adın yanındaki ikon. */
  icon?: IconData | undefined;
  /** Etiket ekranın dilinden başka dildeyse o dil: "tr", "de". Ekran okuyucu onu o dilde söyler. */
  lang?: string | undefined;
  /** Şimdilik seçilemez. */
  disabled?: boolean | undefined;
}

/** Alt menüde ve yan menüde bir sayfa. */
export interface NavigationItem {
  /** Sayfanın kimliği. */
  id: string;
  /** Sayfanın adı, bir ya da iki kelime. */
  label: string;
  /** Adın yanındaki ya da üstündeki ikon. */
  icon: IconData;
  /** Seçiliyken görünen ikon. Verilmezse aynı ikon kalır. */
  selectedIcon?: IconData | undefined;
  /** Yalnızca web: sayfanın adresi. Verilirse öğe bağlantı olur. */
  href?: string | undefined;
  /** Yeni bir şey olduğunu gösteren nokta. Yazı ekran okuyucuya söylenir. */
  notice?: string | undefined;
}

/** Sıradaki yer: üçüncü soru, toplam on. Cümlesini bileşen ekranın dilinde kurar. */
export interface Place {
  value: number;
  total: number;
}

/** Menüde bir satır, ayırıcı ya da başlık. */
export type MenuEntry =
  | {
      type?: 'item' | undefined;
      id: string;
      label: string;
      icon?: IconData | undefined;
      onPress: () => void;
      /** `danger` geri alınamayan iş içindir: en sonda durur, ikonu vardır ve ne silineceğini söyler. Yalnızca yetişkin ekranında. */
      tone?: 'default' | 'danger' | undefined;
      /** Verilirse satır açılıp kapanan bir seçim olur. */
      selected?: boolean | undefined;
      disabled?: boolean | undefined;
    }
  | { type: 'separator'; id: string }
  | { type: 'heading'; id: string; label: string };
