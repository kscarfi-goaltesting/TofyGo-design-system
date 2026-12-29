import { useId, useState } from 'react';
import { loadPose, loadWord, wordNames } from '@ds/art';
import { hasCharacter } from '@ds/brand';
import { offlineStateReasons, OfflineStateTexts, useMessages, type OfflineStateProps as CoreOfflineStateProps, type OfflineStateReason } from '@ds/core';
import { RetryIcon, WifiOffIcon } from '@ds/icons';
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
import { SvgArt } from '../internal/SvgArt.tsx';
import type { WebProps } from '../internal/web-props.ts';

export interface OfflineStateProps extends CoreOfflineStateProps, WebProps<HTMLElement> {}

/** Çocuğun tam ekranındaki çizimler. Markada yoksa yerinde ikon durur. */
const drawings: { readonly [reason in OfflineStateReason]: (() => Promise<string>) | false } = {
  offline: hasCharacter && (() => loadPose('offline')),
  'not-loaded': (wordNames as readonly string[]).includes('bench') && (() => loadWord('bench')),
};
/** Bu ekran açıldığında ağa güvenilmez: çizimler önceden, sayfa yüklenince iner. `false`: inemedi. */
const landed: { [reason in OfflineStateReason]?: boolean } = {};
const fetchDrawings = () => {
  for (const reason of offlineStateReasons) {
    const land = (done: boolean) => () => {
      landed[reason] = done;
    };
    if (drawings[reason]) drawings[reason]().then(land(true), land(false));
  }
};
if (globalThis.document) {
  if (document.readyState === 'complete') fetchDrawings();
  else addEventListener('load', fetchDrawings, { once: true });
}

export function OfflineState({ reason = 'offline', title, description, icon = reason === 'offline' ? WifiOffIcon : RetryIcon, onRetry, retrying = false, size = 'md', testID, className, id, ref }: OfflineStateProps) {
  const messages = useMessages(OfflineStateTexts);
  const { audience } = useApp();
  const titleId = useId();
  const isChild = audience === 'child';
  const isOffline = reason === 'offline';
  const name = title ?? (isOffline ? messages.title : messages.notLoaded);
  // Damgası olan çocuktur: hazır açıklama yetişkine yazılmaz.
  const about = description ?? (isChild && !isOffline ? messages.safe : undefined);
  const full = size === 'full';
  // Çizim inmeden bağlantı kesildiyse yeri boş kalmaz, ikon durur. Karar baştan verilir: açık ekranda hiçbir şey yerinden oynamaz.
  const [ready] = useState(() => ({ online: globalThis.navigator?.onLine !== false, ...landed }));
  const load = isChild && (ready[reason] ?? ready.online) && drawings[reason];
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
          tone={isChild ? (isOffline ? 'notice' : 'record') : 'page'}
          labelledBy={titleId}
          art={load && !isOffline ? <SvgArt className="ds-offline-state__drawing" name="bench" load={load} /> : <EmptyArt size="lg" icon={icon} character={load ? 'offline' : undefined} />}
          action={retry}
        >
          <div className="ds-state-screen__text">
            <p id={titleId} className="ds-heading" data-size="title">
              {name}
            </p>
            {about && <Text align="center">{about}</Text>}
          </div>
        </StateScreen>
      ) : (
        <EmptyState {...root} icon={icon} title={name} description={about} action={retry} />
      )}
      {/* Deneme sonuçsuz bitince ekranda hiçbir şey değişmez; okuyucu cümleyi yeniden duyar. */}
      <Announce text={retrying ? '' : name} />
    </>
  );
}
