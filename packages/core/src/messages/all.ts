import * as own from '@ds/brand/messages';
import type { Locale } from '../logic/locale.ts';
import { brandTexts } from './brand.ts';
import { english, type Messages } from './en.ts';
import type { Texts } from './texts.ts';
import { turkish } from './tr.ts';

const all = (locale: Locale): Messages =>
  Object.fromEntries((Object.keys(english) as (keyof Messages)[]).map((group) => [group, brandTexts({ group, en: english[group], tr: turkish[group], own: own[group] } as Texts, locale)])) as Messages;

// Bütün öbekler birden. Bileşen bunu almaz, yalnızca kendi öbeğini alır; bunlar çeviri aracı, belge ve test içindir.
export const enMessages: Messages = /* @__PURE__ */ all('en');
export const trMessages: Messages = /* @__PURE__ */ all('tr');
