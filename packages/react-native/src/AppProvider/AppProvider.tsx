import { use, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { ClipboardContext, LocaleProvider, MessagesProvider, PlayerContext, type AppProviderProps as CoreAppProviderProps } from '@ds/core';
import { ContainerProvider } from '../internal/container.tsx';
import type { NativeProps } from '../internal/native-props.ts';
import { InterruptArea } from '../internal/interrupt.tsx';
import { fallback, ReducedMotionContext, resolveTokens, AppContext, TokensContext, type AppContextValue } from './context.ts';
import { useDevice } from './device.ts';

export interface AppProviderProps extends CoreAppProviderProps, NativeProps {}

export function AppProvider({ children, theme, audience, contrast, motion, locale, messages, player, createAudio, createVideo, createSpeech, clipboard, style, ref }: AppProviderProps) {
  const parent = use(AppContext);
  const base = parent ?? fallback;
  const device = useDevice();
  const value = useMemo<AppContextValue>(
    () => ({
      theme: theme ?? (parent ? base.theme : 'auto'),
      contrast: contrast ?? (parent ? base.contrast : 'auto'),
      audience: audience ?? base.audience,
      motion: motion ?? base.motion,
      createAudio: createAudio ?? base.createAudio,
      createVideo: createVideo ?? base.createVideo,
      createSpeech: createSpeech ?? base.createSpeech,
    }),
    [parent, base, theme, contrast, audience, motion, createAudio, createVideo, createSpeech],
  );
  const still = value.motion === 'reduce' || device.reducedMotion;
  const tokens = resolveTokens(value, device, still);
  const played = player ? <PlayerContext value={player}>{children}</PlayerContext> : children;
  const copied = clipboard ? <ClipboardContext value={clipboard}>{played}</ClipboardContext> : played;
  const inside = messages ? <MessagesProvider messages={messages}>{copied}</MessagesProvider> : copied;
  const content = (
    <AppContext value={value}>
      <ReducedMotionContext value={still}>
        <TokensContext value={tokens}>{locale ? <LocaleProvider locale={locale}>{inside}</LocaleProvider> : inside}</TokensContext>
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
        {content}
      </ContainerProvider>
    </InterruptArea>
  );
}

const styles = StyleSheet.create({ root: { flex: 1 } });
