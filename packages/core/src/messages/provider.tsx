import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { localeTag, type Locale } from '../logic/locale.ts';
import { enMessages, type Messages } from './en.ts';
import { trMessages } from './tr.ts';

/** Değiştirilmek istenen metinler. Yalnızca değişen anahtarlar yazılır, kalanı hazır metinden gelir. */
export type MessageOverrides = { readonly [Group in keyof Messages]?: Partial<Messages[Group]> | undefined };

/** Geçerli dil. */
export interface LocaleInfo {
  locale: Locale;
  /** `Intl` ve `lang` için tam ad: "tr-TR". */
  tag: string;
}

/** Sağlayıcının taşıdığı değer. */
export interface LocaleValue extends LocaleInfo {
  messages: Messages;
}

/** Dillerin hazır metinleri. */
export const builtInMessages: Readonly<Record<Locale, Messages>> = { en: enMessages, tr: trMessages };

/** Hazır metnin üstüne değişiklikleri yazar. Verilmeyen ve boş bırakılan anahtar olduğu gibi kalır. */
export function mergeMessages(base: Messages, overrides?: MessageOverrides): Messages {
  if (overrides === undefined) return base;
  const merged: Record<string, object> = { ...base };
  for (const [group, values] of Object.entries(overrides)) {
    if (values === undefined) continue;
    const given = Object.entries(values).filter(([, text]) => text !== undefined);
    merged[group] = { ...merged[group], ...Object.fromEntries(given) };
  }
  return merged as Messages;
}

/** Sağlayıcı yokken dil İngilizcedir. */
export const defaultLocale: LocaleValue = { locale: 'en', tag: localeTag.en, messages: enMessages };

/**
 * İçteki sağlayıcının değeri. En yakın olan kazanır.
 * Dil aynıysa dıştaki değişiklikler sürer. Dil değişirse yeni dilin hazır metninden başlanır:
 * Türkçe ekranın içindeki İngilizce çocuk bölümüne Türkçe söz karışmaz.
 */
export function nestLocale(outer: LocaleValue, locale: Locale = outer.locale, overrides?: MessageOverrides): LocaleValue {
  if (locale === outer.locale) return overrides === undefined ? outer : { ...outer, messages: mergeMessages(outer.messages, overrides) };
  return { locale, tag: localeTag[locale], messages: mergeMessages(builtInMessages[locale], overrides) };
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

/** Bileşenin göstereceği hazır metinler: `useMessages().Tooltip.label`. */
export function useMessages(): Messages {
  return useContext(LocaleContext).messages;
}

/** Geçerli dil ve tam adı. Tarih, sayı ve büyük harf bununla yazılır. */
export function useLocale(): LocaleInfo {
  return useContext(LocaleContext);
}
