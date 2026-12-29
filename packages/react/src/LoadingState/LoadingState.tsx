import { useEffect } from 'react';
import { loadPose } from '@ds/art';
import { hasCharacter } from '@ds/brand';
import { LoadingStateTexts, useLoadingDelay, useMessages, type LoadingStateProps as CoreLoadingStateProps } from '@ds/core';
import { Spinner } from '../Spinner/Spinner.tsx';
import { Text } from '../Text/Text.tsx';
import { useApp } from '../AppProvider/context.ts';
import { CharacterStage } from '../CharacterStage/CharacterStage.tsx';
import { cx } from '../internal/cx.ts';
import { StateScreen } from '../internal/state-screen.tsx';
import type { WebProps } from '../internal/web-props.ts';

export interface LoadingStateProps extends CoreLoadingStateProps, WebProps<HTMLDivElement> {}

export function LoadingState({ title, longMessage, action, size = 'lg', phase: fixed, testID, className, id, ref }: LoadingStateProps) {
  const messages = useMessages(LoadingStateTexts);
  const { audience } = useApp();
  const counted = useLoadingDelay(fixed === undefined);
  const phase = fixed ?? counted;
  const name = title ?? messages.title;
  const help = longMessage ?? messages.long;
  const long = phase === 'long';
  const shown = long || phase === 'loading';
  const drawn = hasCharacter && size === 'lg' && audience === 'child';
  // Çizim sessiz geçen ilk saniyede iner: ekran belirince yeri boş durmaz.
  useEffect(() => {
    if (drawn) loadPose('loading').catch(() => {});
  }, [drawn]);

  // Yardımın yeri baştan ayrılır: sekizinci saniyede parçalar yerinden oynamaz.
  const more = (
    <div className="ds-loading-state__help" data-visible={long || undefined}>
      <div aria-hidden="true">
        <Text align="center">{help}</Text>
      </div>
      {action}
    </div>
  );
  const emblems = (
    <>
      <Spinner size={size} delayed={false} label="" />
      <p className="ds-heading" data-size={size === 'lg' ? 'title' : 'card'} aria-hidden="true">
        {name}
      </p>
    </>
  );
  return (
    <div ref={ref} id={id} className={cx('ds-loading-state', className)} data-size={size} data-phase={phase} data-testid={testID}>
      {/* Bölge boş doğar, yazısı sonra gelir: ekran okuyucu yalnızca değişen yazıyı söyler. */}
      <span className="ds-hidden" role="status">
        {shown ? `${name} ${long ? help : ''}` : ''}
      </span>
      {shown &&
        (size === 'lg' ? (
          // Çocuk ekranında valizi karakter hazırlar. Poz durur; tek hareket parçalarındır.
          <StateScreen tone="calm" figure art={drawn && <CharacterStage pose="loading" size="xl" alt="" />} action={more}>
            {emblems}
          </StateScreen>
        ) : (
          <div className="ds-loading-state__inside">
            {emblems}
            {more}
          </div>
        ))}
    </div>
  );
}
