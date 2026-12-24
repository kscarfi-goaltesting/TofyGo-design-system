import type { CityName, SceneName } from './names.ts'

export interface City {
  /** Çocuk ekranında ve İngilizce arayüzde görünen ad. */
  readonly name: string
  /** Türkçe arayüzde görünen ad. */
  readonly nameTr: string
  readonly country: string
  readonly countryTr: string
  /** Damganın alt metni. */
  readonly alt: string
  readonly altTr: string
  /** Şehrin çizildiği saat. Pati penceresinde parmaklar soldan sağa bu sırayla dolar. */
  readonly time: DayTime
  /** Sahnenin zemin rengi. Sahnenin yanında kalan boşluk bu renkle dolar. */
  readonly ground: 'street-light' | 'dusk' | 'paper' | 'night-train'
  /**
   * Sahne kabından genişse ortada kalacak nokta: genişliğin payı, 0-1. Pati penceresinin parmağında da
   * bu nokta ortadadır. İlk dört şehrinki kitteki onaylı pencerede ölçüldü (`iz/TofyGo-pencere-bos.png`),
   * ötekiler marka sitesinin pencere kurucusundan alındı.
   */
  readonly focusX: number
  /**
   * `world-map` sahnesindeki yeri: genişliğin ve yüksekliğin payı, 0-1. Haritada şehir noktası
   * çizili değildir; yer, çizimin kara biçimine bakılarak ölçüldü.
   */
  readonly map: { readonly x: number; readonly y: number }
}

/** Günün dört saati, pati penceresindeki sırasıyla. */
export const dayTimes = ['morning', 'noon', 'afternoon', 'evening'] as const
export type DayTime = (typeof dayTimes)[number]

export const cities: Readonly<Record<CityName, City>> = {
  cairo: {
    name: 'Cairo',
    nameTr: 'Kahire',
    country: 'Egypt',
    countryTr: 'Mısır',
    alt: 'A sailing boat on the river. Two palm trees.',
    altTr: 'Nehirde bir yelkenli, iki palmiye.',
    time: 'noon',
    ground: 'dusk',
    focusX: 0.66,
    map: { x: 0.541, y: 0.446 },
  },
  istanbul: {
    name: 'Istanbul',
    nameTr: 'İstanbul',
    country: 'Türkiye',
    countryTr: 'Türkiye',
    alt: 'A ferry at the pier. Narrow houses on the hill.',
    altTr: 'Vapur iskelede, yokuşta dar evler.',
    time: 'morning',
    ground: 'street-light',
    focusX: 0.479,
    map: { x: 0.536, y: 0.359 },
  },
  lisbon: {
    name: 'Lisbon',
    nameTr: 'Lizbon',
    country: 'Portugal',
    countryTr: 'Portekiz',
    alt: 'A tram in a narrow street. Flowers on a balcony.',
    altTr: 'Dar sokakta bir tramvay, balkonda saksı.',
    time: 'morning',
    ground: 'street-light',
    focusX: 0.62,
    map: { x: 0.430, y: 0.386 },
  },
  london: {
    name: 'London',
    nameTr: 'Londra',
    country: 'United Kingdom',
    countryTr: 'Birleşik Krallık',
    alt: 'A row of houses in the rain. One umbrella.',
    altTr: 'Yağmurda sıra evler, bir şemsiye.',
    time: 'noon',
    ground: 'dusk',
    focusX: 0.5415,
    map: { x: 0.460, y: 0.297 },
  },
  'new-york': {
    name: 'New York',
    nameTr: 'New York',
    country: 'United States',
    countryTr: 'Amerika Birleşik Devletleri',
    alt: 'A train above brick houses.',
    altTr: 'Tuğla evlerin üstünden geçen tren.',
    time: 'afternoon',
    ground: 'paper',
    focusX: 0.392,
    map: { x: 0.253, y: 0.354 },
  },
  rio: {
    name: 'Rio de Janeiro',
    nameTr: 'Rio de Janeiro',
    country: 'Brazil',
    countryTr: 'Brezilya',
    alt: 'Coconuts on a stand. A hill behind.',
    altTr: 'Tezgâhta hindistan cevizleri, arkada bir tepe.',
    time: 'afternoon',
    ground: 'paper',
    focusX: 0.5,
    map: { x: 0.317, y: 0.744 },
  },
  seoul: {
    name: 'Seoul',
    nameTr: 'Seul',
    country: 'South Korea',
    countryTr: 'Güney Kore',
    alt: 'A food cart under the moon.',
    altTr: 'Ay ışığında bir yemek arabası.',
    time: 'evening',
    ground: 'night-train',
    focusX: 0.52,
    map: { x: 0.854, y: 0.410 },
  },
  tokyo: {
    name: 'Tokyo',
    nameTr: 'Tokyo',
    country: 'Japan',
    countryTr: 'Japonya',
    alt: 'Evening shops. One bicycle.',
    altTr: 'Akşam dükkânları, bir bisiklet.',
    time: 'evening',
    ground: 'night-train',
    focusX: 0.411,
    map: { x: 0.894, y: 0.418 },
  },
}

export interface Scene {
  readonly alt: string
  readonly altTr: string
}

/** Bütün sahnelerin en-boy oranı (3344 × 1882). */
export const sceneAspectRatio = 3344 / 1882

export const scenes: Readonly<Record<SceneName, Scene>> = {
  cairo: {
    alt: 'A juice stand in front. A sailing boat on the river.',
    altTr: 'Meyve suyu tezgâhı önde, nehirde bir yelkenli.',
  },
  istanbul: {
    alt: 'A tea stand in front. A ferry in the middle. A tower far behind.',
    altTr: 'Çay tezgâhı önde, vapur ortada, kule en arkada.',
  },
  lisbon: {
    alt: 'A pastry stand in front. A tram comes down the street.',
    altTr: 'Tatlı tezgâhı önde, yokuştan inen tramvay ortada, nehir arkada.',
  },
  london: {
    alt: 'A row of houses in the rain. A red post box.',
    altTr: 'Yağmurda sıra evler, önde bir posta kutusu ve otobüs.',
  },
  'new-york': {
    alt: 'A train above the street. A fruit shop below.',
    altTr: 'Ufukta binalar, ortada yüksekten geçen tren, önde bir manav.',
  },
  rio: {
    alt: 'A coconut stand in front. A cable car far away.',
    altTr: 'Kaldırımda bir tezgâh ve iki tabure, uzakta küçük bir teleferik.',
  },
  seoul: {
    alt: 'A food cart in the evening. Towers far behind.',
    altTr: 'Sokak arabasından buhar yükseliyor, arkada kiremit çatılar ve kuleler.',
  },
  tokyo: {
    alt: 'A small shop at night. Yellow light in every window.',
    altTr: 'Gece küçük bir dükkân, her pencerede sarı ışık yanıyor.',
  },
  'night-train': {
    alt: 'A night train. A city in the window.',
    altTr: 'Gece treninin içi, pencerede bir şehir.',
  },
  'world-map': {
    alt: 'A map of the world.',
    altTr: 'Sınırsız ve yazısız dünya haritası.',
  },
}
