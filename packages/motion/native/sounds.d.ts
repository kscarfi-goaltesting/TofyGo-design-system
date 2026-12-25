import type { SoundName } from '@ds/brand/names';
import type { NativeSource } from './motions.js';

/** Sesin çeşitleri, m4a. Birden fazlaysa sırayla çal, boşsa o an sessizdir. Ses çalmayan uygulama bu girişi almaz. */
export declare const soundSources: Readonly<Record<SoundName, readonly NativeSource[]>>;
