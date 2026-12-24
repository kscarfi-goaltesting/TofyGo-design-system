// build/generate.ts yazar, elle değiştirme.
/** `<Image source>` içine olduğu gibi konur. Görsel üç kat çözünürlüktedir; boyu her zaman sen ver. */
export type NativeImage = number | { readonly uri: string; readonly width: number; readonly height: number }

/** Expo'nun `useFonts` işlevine konur: `useFonts(fontSources)`. */
export type FontFile = number | string

export declare const stampSources: Readonly<
  Record<
    | 'cairo'
    | 'istanbul'
    | 'lisbon'
    | 'london'
    | 'new-york'
    | 'rio'
    | 'seoul'
    | 'tokyo',
    NativeImage
  >
>

export declare const printedStampSources: Readonly<
  Record<
    | 'cairo'
    | 'istanbul'
    | 'lisbon'
    | 'london'
    | 'new-york'
    | 'rio'
    | 'seoul'
    | 'tokyo',
    NativeImage
  >
>

export declare const sceneSources: Readonly<
  Record<
    | 'cairo'
    | 'istanbul'
    | 'lisbon'
    | 'london'
    | 'new-york'
    | 'rio'
    | 'seoul'
    | 'tokyo'
    | 'night-train'
    | 'world-map',
    NativeImage
  >
>

export declare const cityViewSources: Readonly<
  Record<
    | 'cairo'
    | 'istanbul'
    | 'lisbon'
    | 'london'
    | 'new-york'
    | 'rio'
    | 'seoul'
    | 'tokyo',
    NativeImage
  >
>

export declare const wordSources: Readonly<
  Record<
    | 'apple'
    | 'backpack'
    | 'ball'
    | 'bench'
    | 'bicycle'
    | 'boots'
    | 'bottle'
    | 'bread'
    | 'bus'
    | 'camera'
    | 'cheese'
    | 'clock'
    | 'flower'
    | 'hat'
    | 'ice-cream'
    | 'key'
    | 'lamp'
    | 'letter'
    | 'map'
    | 'orange'
    | 'suitcase'
    | 'tea'
    | 'ticket'
    | 'umbrella',
    NativeImage
  >
>

export declare const logoSources: Readonly<
  Record<
    | 'primary'
    | 'on-dark'
    | 'mono-light'
    | 'mono-dark',
    NativeImage
  >
>

export declare const lockupSources: Readonly<
  Record<
    | 'horizontal'
    | 'horizontal-on-dark'
    | 'stacked'
    | 'stacked-on-dark'
    | 'app-icon',
    NativeImage
  >
>

export declare const neighbourSources: Readonly<
  Record<
    | 'child-on-bicycle'
    | 'father-and-child'
    | 'girl-with-umbrella'
    | 'grandfather-reading'
    | 'grandmother-with-flowers'
    | 'teen-with-ball'
    | 'woman-at-market'
    | 'woman-with-bread',
    NativeImage
  >
>

export declare const poseSources: Readonly<
  Record<
    | 'passport'
    | 'suitcase'
    | 'map'
    | 'waiting'
    | 'reading'
    | 'writing'
    | 'sign'
    | 'istanbul'
    | 'london'
    | 'new-york'
    | 'tokyo',
    NativeImage
  >
>

export declare const patternSources: Readonly<
  Record<
    | 'day'
    | 'night',
    NativeImage
  >
>

export declare const fontSources: Readonly<
  Record<
    | 'Baloo2-Bold'
    | 'AtkinsonNext-Regular'
    | 'AtkinsonNext-Bold',
    FontFile
  >
>
