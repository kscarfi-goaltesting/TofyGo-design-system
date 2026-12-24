import { use, useMemo } from 'react';
import { LocaleProvider, localeTag, MessagesProvider, useLocale, type TofyProviderProps as CoreTofyProviderProps } from '@tofygo/core';
import { cx } from '../internal/cx.ts';
import type { WebProps } from '../internal/web-props.ts';
import { fallback, TofyContext, type TofyContextValue } from './context.ts';

export interface TofyProviderProps extends CoreTofyProviderProps, WebProps<HTMLDivElement> {}

export function TofyProvider({ children, theme, audience, contrast, motion, locale, messages, onSound, onHaptic, createAudio, createSpeech, className, id, ref }: TofyProviderProps) {
  const parent = use(TofyContext);
  const base = parent ?? fallback;
  const inherited = useLocale();
  const value = useMemo<TofyContextValue>(
    () => ({
      theme: theme ?? (parent ? base.theme : 'auto'),
      contrast: contrast ?? (parent ? base.contrast : 'auto'),
      audience: audience ?? base.audience,
      motion: motion ?? base.motion,
      onSound: onSound ?? base.onSound,
      onHaptic: onHaptic ?? base.onHaptic,
      createAudio: createAudio ?? base.createAudio,
      createSpeech: createSpeech ?? base.createSpeech,
    }),
    [parent, base, theme, contrast, audience, motion, onSound, onHaptic, createAudio, createSpeech],
  );
  // İçteki sağlayıcı yalnızca değiştirdiğini yazar; gerisi en yakın üst kapsamdan miras kalır.
  const own = parent ? { theme, contrast, audience, motion } : value;
  const inside = messages ? <MessagesProvider messages={messages}>{children}</MessagesProvider> : children;
  return (
    <TofyContext value={value}>
      <div
        ref={ref}
        id={id}
        className={cx('tg-scope', !parent && 'tg-root', className)}
        // Kökte her zaman yazılır: dil verilmese de hazır metinler bir dildedir, okuyucu onları sayfanın diliyle okumasın.
        lang={locale ? localeTag[locale] : parent ? undefined : inherited.tag}
        data-theme={own.theme}
        data-contrast={own.contrast}
        data-audience={own.audience}
        data-motion={own.motion === 'reduce' ? 'reduce' : undefined}
      >
        {locale ? <LocaleProvider locale={locale}>{inside}</LocaleProvider> : inside}
      </div>
    </TofyContext>
  );
}
