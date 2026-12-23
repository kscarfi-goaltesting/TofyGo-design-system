// build/generate.ts yazar, elle değiştirme.
import type {
  TeachingName,
  WindowName,
} from '../names.ts'

/** `<Image source>` ve `useFonts` için kaynak. Metro'da görsel numarasıdır. */
export type NativeSource = number

export declare const pawWindowSources: Readonly<Record<WindowName, NativeSource>>
export declare const teachingSources: Readonly<Record<TeachingName, NativeSource>>
