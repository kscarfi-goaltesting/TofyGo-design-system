import type { SoundName } from '@tofygo/core';
import type { NativeSource } from './motions.js';

/** Sesin çeşitleri, m4a. Birden fazlaysa sırayla çal. Hepsi 710 KB'tır; ses çalmayan uygulama bu girişi almaz. */
export declare const soundSources: Readonly<Record<SoundName, readonly NativeSource[]>>;
