import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { localeTag, type Locale } from '../logic/locale.ts';
import { brandTexts } from './brand.ts';
import type { Messages } from './en.ts';
import type { Texts } from './texts.ts';

/** Değiştirilmek istenen metinler. Yalnızca değişen anahtarlar yazılır, kalanı hazır metinden gelir. */
export type MessageOverrides = { readonly [Group in keyof Messages]?: Partial<Messages[Group]> | undefined };

/** Geçerli dil. */
export interface LocaleInfo {
  locale: Locale;
  /** `Intl` ve `lang` için tam ad: "tr-TR". */
  tag: string;
}

/** Sağlayıcının taşıdığı değer. Hazır metinler burada durmaz, her bileşen kendi metnini getirir. */
export interface LocaleValue extends LocaleInfo {
  overrides?: MessageOverrides | undefined;
}

const given = (values: object) => Object.fromEntries(Object.entries(values).filter(([, text]) => text !== undefined));

/** İki değişikliği birleştirir. İçteki kazanır; verilmeyen ve boş bırakılan anahtar olduğu gibi kalır. */
export function mergeOverrides(outer: MessageOverrides | undefined, inner: MessageOverrides | undefined): MessageOverrides | undefined {
  if (!outer || !inner) return outer ?? inner;
  const merged: Record<string, object> = { ...outer };
  for (const [group, values] of Object.entries(inner)) if (values) merged[group] = { ...merged[group], ...given(values) };
  return merged;
}

/** Aynı değişiklik için hep aynı nesne döner, yoksa her çizim yeni metin sayılır. */
const written = new WeakMap<object, WeakMap<object, object>>();

/** Bileşenin geçerli dildeki metni, uygulamanın değişiklikleriyle. */
export function textsFor<Group extends keyof Messages>(texts: Texts<Group>, { locale, overrides }: LocaleValue): Messages[Group] {
  const base = brandTexts(texts, locale);
  const changes = overrides?.[texts.group];
  if (!changes) return base;
  const known = written.get(changes) ?? new WeakMap<object, object>();
  written.set(changes, known);
  const merged = known.get(base) ?? { ...base, ...given(changes) };
  known.set(base, merged);
  return merged as Messages[Group];
}

/** Sağlayıcı yokken dil İngilizcedir. */
export const defaultLocale: LocaleValue = { locale: 'en', tag: localeTag.en };

/**
 * İçteki sağlayıcının değeri. En yakın olan kazanır.
 * Dil aynıysa dıştaki değişiklikler sürer. Dil değişirse yeni dilin hazır metninden başlanır:
 * Türkçe ekranın içindeki İngilizce çocuk bölümüne Türkçe söz karışmaz.
 */
export function nestLocale(outer: LocaleValue, locale: Locale = outer.locale, overrides?: MessageOverrides): LocaleValue {
  if (locale !== outer.locale) return { locale, tag: localeTag[locale], overrides };
  return overrides === undefined ? outer : { ...outer, overrides: mergeOverrides(outer.overrides, overrides) };
}

const LocaleContext = createContext<LocaleValue>(defaultLocale);

/** `LocaleProvider` prop'ları. */
export interface LocaleProviderProps {
  /** Verilmezse dıştaki dil sürer. */
  locale?: Locale | undefined;
  /** Bileşenin dışında bir kez yazılır; her çizimde yeniden kurulursa içindekiler de yeniden çizilir. */
  messages?: MessageOverrides | undefined;
  children?: ReactNode;
}

/** Hazır metinlerin dilini ve değişikliklerini içeriye verir. */
export function LocaleProvider({ locale, messages, children }: LocaleProviderProps) {
  const outer = useContext(LocaleContext);
  const value = useMemo(() => nestLocale(outer, locale, messages), [outer, locale, messages]);
  return <LocaleContext value={value}>{children}</LocaleContext>;
}

/** Yalnızca metinleri değiştirir, dil dıştaki gibi kalır. */
export function MessagesProvider({ messages, children }: Pick<LocaleProviderProps, 'messages' | 'children'>) {
  return <LocaleProvider messages={messages}>{children}</LocaleProvider>;
}

/** Hazır metinler, sağlayıcının dilinde: `useMessages(commonTexts).close`. */
export function useMessages<Group extends keyof Messages>(texts: Texts<Group>): Messages[Group] {
  return textsFor(texts, useContext(LocaleContext));
}

/** Geçerli dil ve tam adı. Tarih, sayı ve büyük harf bununla yazılır. */
export function useLocale(): LocaleInfo {
  return useContext(LocaleContext);
}
