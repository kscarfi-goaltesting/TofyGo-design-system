import { use, useCallback, useEffect, useMemo } from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import { ClipboardContext, LocaleProvider, MessagesProvider, PlayerContext, StillContext, type AppProviderProps as CoreAppProviderProps } from '@ds/core';
import { ContainerProvider } from '../internal/container.tsx';
import type { NativeProps } from '../internal/native-props.ts';
import { InterruptArea } from '../internal/interrupt.tsx';
import { statusBar, useWindowInsets, WindowInsetsContext } from '../internal/screen.ts';
import { fallback, ReducedMotionContext, resolveTokens, AppContext, TokensContext, type AppContextValue } from './context.ts';
import { useDevice } from './device.ts';

export interface AppProviderProps extends CoreAppProviderProps, NativeProps {}

export function AppProvider({ children, theme, audience, contrast, motion, locale, messages, player, createAudio, createVideo, createSpeech, clipboard, style, ref }: AppProviderProps) {
  const parent = use(AppContext);
  const base = parent ?? fallback;
  const device = useDevice();
  const outer = use(PlayerContext);
  const sounds = player ?? outer;
  // Telefon sessizdeyken kelime duyulur, efekt ve müzik susar: ikisini oynatıcı ayırır.
  const speak = useMemo(() => (createAudio && sounds?.aloud ? sounds.aloud(createAudio) : createAudio), [createAudio, sounds]);
  const value = useMemo<AppContextValue>(
    () => ({
      theme: theme ?? (parent ? base.theme : 'auto'),
      contrast: contrast ?? (parent ? base.contrast : 'auto'),
      audience: audience ?? base.audience,
      motion: motion ?? base.motion,
      createAudio: speak ?? base.createAudio,
      createVideo: createVideo ?? base.createVideo,
      createSpeech: createSpeech ?? base.createSpeech,
    }),
    [parent, base, theme, contrast, audience, motion, speak, createVideo, createSpeech],
  );
  const still = value.motion === 'reduce' || device.reducedMotion;
  const tokens = resolveTokens(value, device, still);
  const isStill = useCallback(() => still, [still]);
  // Oynatıcı değişince eskisi susar: iki ses üst üste binmez.
  useEffect(() => () => player?.stop?.(), [player]);
  const played = player ? <PlayerContext value={player}>{children}</PlayerContext> : children;
  const copied = clipboard ? <ClipboardContext value={clipboard}>{played}</ClipboardContext> : played;
  const inside = messages ? <MessagesProvider messages={messages}>{copied}</MessagesProvider> : copied;
  // Kökün gördüğü pay pencerenindir: içeride biri onu sıfırlasa da açılan pencere çentiği bilir.
  const windowInsets = useWindowInsets();
  const content = (
    <AppContext value={value}>
      <ReducedMotionContext value={still}>
        <StillContext value={isStill}>
          <TokensContext value={tokens}>
            <WindowInsetsContext value={windowInsets}>{locale ? <LocaleProvider locale={locale}>{inside}</LocaleProvider> : inside}</WindowInsetsContext>
          </TokensContext>
        </StillContext>
      </ReducedMotionContext>
    </AppContext>
  );
  // İçteki sağlayıcı düzeni değiştirmez; yalnızca kökteki sağlayıcı ekranı kaplar ve genişliği ölçer.
  if (parent)
    return style ? (
      <View ref={ref} style={style}>
        {content}
      </View>
    ) : (
      content
    );
  return (
    <InterruptArea>
      <ContainerProvider ref={ref} style={[styles.root, { backgroundColor: tokens.surface.canvas }, style]}>
        {/* Saat ve pil kökün boyadığı zeminde okunur. Uygulamanın ya da ekranın içeride verdiği renk bundan sonra gelir ve geçerli olur. */}
        <StatusBar barStyle={statusBar[value.theme === 'auto' ? device.theme : value.theme]} />
        {content}
      </ContainerProvider>
    </InterruptArea>
  );
}

const styles = StyleSheet.create({ root: { flex: 1 } });
