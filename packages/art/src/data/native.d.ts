// build/generate.ts yazar, elle değiştirme.
import type {
  CityName,
  LockupName,
  LogoName,
  NeighbourName,
  PatternName,
  SceneName,
  WordName,
} from '../names.ts'

/** `<Image source>` ve `useFonts` için kaynak. Metro'da görsel numarasıdır. */
export type NativeSource = number

/** Yazı yüzünün `useFonts` ile yüklenen adı. */
export type FontName = 'Baloo2-Bold' | 'AtkinsonNext-Regular' | 'AtkinsonNext-Bold'

export declare const stampSources: Readonly<Record<CityName, NativeSource>>
export declare const printedStampSources: Readonly<Record<CityName, NativeSource>>
export declare const sceneSources: Readonly<Record<SceneName, NativeSource>>
export declare const cityViewSources: Readonly<Record<CityName, NativeSource>>
export declare const wordSources: Readonly<Record<WordName, NativeSource>>
export declare const logoSources: Readonly<Record<LogoName, NativeSource>>
export declare const lockupSources: Readonly<Record<LockupName, NativeSource>>
export declare const neighbourSources: Readonly<Record<NeighbourName, NativeSource>>
export declare const patternSources: Readonly<Record<PatternName, NativeSource>>
export declare const fontSources: Readonly<Record<FontName, NativeSource>>
