import { useId, useState } from 'react';
import { loadPose } from '@ds/art';
import { hasCharacter } from '@ds/brand';
import { OfflineStateTexts, useMessages, type OfflineStateProps as CoreOfflineStateProps } from '@ds/core';
import { WifiOffIcon } from '@ds/icons';
import { Button } from '../Button/Button.tsx';
import { EmptyState } from '../EmptyState/EmptyState.tsx';
import { Text } from '../Text/Text.tsx';
import { useApp } from '../AppProvider/context.ts';
import { Announce } from '../internal/announce.tsx';
import { cx } from '../internal/cx.ts';
import { EmptyArt } from '../internal/empty-art.tsx';
import { leaving } from '../internal/moving.ts';
import { useMergedRef } from '../internal/refs.ts';
import { StateScreen } from '../internal/state-screen.tsx';
import type { WebProps } from '../internal/web-props.ts';

export interface OfflineStateProps extends CoreOfflineStateProps, WebProps<HTMLElement> {}

/** Bu ekran açıldığında bağlantı yoktur: çizimi önceden, sayfa yüklenince iner. `false`: inemedi. */
let landed: boolean | undefined;
const fetchDrawing = () => {
  loadPose('offline').then(
    () => {
      landed = true;
    },
    () => {
      landed = false;
    },
  );
};
if (hasCharacter && globalThis.document) {
  if (document.readyState === 'complete') fetchDrawing();
  else addEventListener('load', fetchDrawing, { once: true });
}

export function OfflineState({ title, description, icon = WifiOffIcon, onRetry, retrying = false, size = 'md', testID, className, id, ref }: OfflineStateProps) {
  const messages = useMessages(OfflineStateTexts);
  const { audience } = useApp();
  const titleId = useId();
  const name = title ?? messages.title;
  const full = size === 'full';
  // Çizim inmeden bağlantı kesildiyse yeri boş kalmaz, ikon durur. Karar baştan verilir: açık ekranda hiçbir şey yerinden oynamaz.
  const [drawn] = useState(() => landed ?? globalThis.navigator?.onLine !== false);
  const retry = (
    // Kartın içinde beklerken okunan uzun yazı da tek satırda kalsın diye buton bir boy küçüktür.
    <Button onPress={onRetry} loading={retrying} loadingLabel={messages.retrying} fullWidth={full} size={full ? undefined : 'md'}>
      {messages.retry}
    </Button>
  );
  const root = { ref: useMergedRef(ref, leaving), id, className, testID };
  return (
    <>
      {full ? (
        <StateScreen
          {...root}
          className={cx('ds-offline-state', className)}
          tone={audience === 'child' ? 'notice' : 'page'}
          emblem="top-right"
          labelledBy={titleId}
          art={<EmptyArt size="lg" icon={icon} character={hasCharacter && audience === 'child' && drawn ? 'offline' : undefined} />}
          action={retry}
        >
          <div className="ds-state-screen__text">
            <p id={titleId} className="ds-heading" data-size="title">
              {name}
            </p>
            {description && <Text align="center">{description}</Text>}
          </div>
        </StateScreen>
      ) : (
        <EmptyState {...root} icon={icon} title={name} description={description} action={retry} />
      )}
      {/* Deneme sonuçsuz bitince ekranda hiçbir şey değişmez; okuyucu cümleyi yeniden duyar. */}
      <Announce text={retrying ? '' : name} />
    </>
  );
}
