// build/generate.ts yazar, elle değiştirme.
/** `<Image source>` içine olduğu gibi konur. Görsel üç kat çözünürlüktedir; boyu her zaman sen ver. */
export type NativeImage = number | { readonly uri: string; readonly width: number; readonly height: number }

export declare const pawWindowSources: Readonly<
  Record<
    | 'empty'
    | 'tofy'
    | 'tofy-light-pad',
    NativeImage
  >
>

export declare const teachingSources: Readonly<
  Record<
    | 'ant-nest'
    | 'greenhouse'
    | 'museum'
    | 'station'
    | 'telescope'
    | 'lake-van-1'
    | 'lake-van-2'
    | 'lake-van-3'
    | 'lake-van-4',
    NativeImage
  >
>
