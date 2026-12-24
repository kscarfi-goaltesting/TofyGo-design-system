import { OfflineStateTexts, useMessages, type OfflineStateProps as CoreOfflineStateProps } from '@tofygo/core';
import { WifiOffIcon } from '@tofygo/icons';
import { Button } from '../Button/Button.tsx';
import { EmptyState } from '../EmptyState/EmptyState.tsx';
import { useTofy } from '../TofyProvider/context.ts';
import { Announce } from '../internal/announce.tsx';
import { StateScreen } from '../internal/state-screen.tsx';
import type { WebProps } from '../internal/web-props.ts';

export interface OfflineStateProps extends CoreOfflineStateProps, WebProps<HTMLElement> {}

export function OfflineState({ title, description, onRetry, retrying = false, size = 'md', testID, className, id, ref }: OfflineStateProps) {
  const messages = useMessages(OfflineStateTexts);
  const { audience } = useTofy();
  const name = title ?? messages.title;
  const full = size === 'full';
  const retry = (
    // Kartın içinde beklerken okunan uzun yazı da tek satırda kalsın diye buton bir boy küçüktür.
    <Button onPress={onRetry} loading={retrying} loadingLabel={messages.retrying} fullWidth={full} size={full ? undefined : 'md'}>
      {messages.retry}
    </Button>
  );
  const root = { ref, id, className, testID };
  return (
    <>
      {full ? (
        <StateScreen {...root} tone={audience === 'child' ? 'sun' : 'morning'} paw="top-right" action={retry}>
          <EmptyState size="lg" icon={WifiOffIcon} tofy={audience === 'child' ? 'map' : undefined} title={name} description={description} />
        </StateScreen>
      ) : (
        <EmptyState {...root} icon={WifiOffIcon} title={name} description={description} action={retry} />
      )}
      {/* Deneme sonuçsuz bitince ekranda hiçbir şey değişmez; okuyucu cümleyi yeniden duyar. */}
      <Announce text={retrying ? '' : name} />
    </>
  );
}
