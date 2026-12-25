import { useRef } from 'react';
import { StyleSheet } from 'react-native';
import { OfflineStateTexts, useMessages, type OfflineStateProps as CoreOfflineStateProps } from '@ds/core';
import { WifiOffIcon } from '@ds/icons';
import { Button } from '../Button/Button.tsx';
import { EmptyState } from '../EmptyState/EmptyState.tsx';
import { useApp } from '../AppProvider/context.ts';
import { useAnnounce } from '../internal/announce.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { StateScreen } from '../internal/state-screen.tsx';

export interface OfflineStateProps extends CoreOfflineStateProps, NativeProps {}

export function OfflineState({ title, description, onRetry, retrying = false, size = 'md', testID, style, ref }: OfflineStateProps) {
  const messages = useMessages(OfflineStateTexts);
  const { audience } = useApp();
  const name = title ?? messages.title;
  const full = size === 'full';
  // Ekran yerinde değişir: okuyucu bağlantının gittiğini hemen, deneme sonuçsuz bitince de yeniden duyar.
  useAnnounce(retrying ? messages.retrying : name, useRef(true));
  const retry = (
    // Kartın içinde beklerken okunan uzun yazı da tek satırda kalsın diye buton bir boy küçüktür.
    <Button onPress={onRetry} loading={retrying} loadingLabel={messages.retrying} accessibilityLabel={retrying ? messages.retrying : messages.retry} fullWidth={full} size={full ? undefined : 'md'}>
      {messages.retry}
    </Button>
  );
  const root = { ref, testID, style };
  if (full)
    return (
      <StateScreen {...root} tone={audience === 'child' ? 'notice' : 'page'} emblem="top-right" action={retry}>
        {/* Payı ekran verir. Boş durumun kendi payı da eklenirse buton yazıdan kopar ve kısa telefonda ilk ekrana sığmaz. */}
        <EmptyState size="lg" icon={WifiOffIcon} character={audience === 'child' ? 'map' : undefined} title={name} description={description} style={styles.bare} />
      </StateScreen>
    );
  return <EmptyState {...root} icon={WifiOffIcon} title={name} description={description} action={retry} />;
}

const styles = StyleSheet.create({
  bare: { paddingVertical: 0 },
});
