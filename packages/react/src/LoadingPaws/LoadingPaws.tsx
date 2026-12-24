import { LoadingPawsTexts, useLoadingDelay, useMessages, type LoadingPawsProps as CoreLoadingPawsProps } from '@tofygo/core';
import { Spinner } from '../Spinner/Spinner.tsx';
import { Text } from '../Text/Text.tsx';
import { useTofy } from '../TofyProvider/context.ts';
import { TofyStage } from '../TofyStage/TofyStage.tsx';
import { cx } from '../internal/cx.ts';
import { StateScreen } from '../internal/state-screen.tsx';
import type { WebProps } from '../internal/web-props.ts';

export interface LoadingPawsProps extends CoreLoadingPawsProps, WebProps<HTMLDivElement> {}

export function LoadingPaws({ title, longMessage, action, size = 'lg', phase: fixed, testID, className, id, ref }: LoadingPawsProps) {
  const messages = useMessages(LoadingPawsTexts);
  const { audience } = useTofy();
  const counted = useLoadingDelay(fixed === undefined);
  const phase = fixed ?? counted;
  const name = title ?? messages.title;
  const help = longMessage ?? messages.long;
  const long = phase === 'long';
  const shown = long || phase === 'loading';

  // Yardımın yeri baştan ayrılır: sekizinci saniyede parmaklar yerinden oynamaz.
  const more = (
    <div className="tg-loading-paws__help" data-visible={long || undefined}>
      <div aria-hidden="true">
        <Text align="center">{help}</Text>
      </div>
      {action}
    </div>
  );
  const paws = (
    <>
      {/* Çocuk ekranında valizi Tofy hazırlar. Poz durur; tek hareket parmaklarındır. */}
      {size === 'lg' && audience === 'child' && <TofyStage pose="suitcase" size="xl" alt="" />}
      <Spinner size={size} delayed={false} label="" />
      <p className="tg-heading" data-size={size === 'lg' ? 'title' : 'card'} aria-hidden="true">
        {name}
      </p>
    </>
  );
  return (
    <div ref={ref} id={id} className={cx('tg-loading-paws', className)} data-size={size} data-phase={phase} data-testid={testID}>
      {/* Bölge boş doğar, yazısı sonra gelir: ekran okuyucu yalnızca değişen yazıyı söyler. */}
      <span className="tg-hidden" role="status">
        {shown ? `${name} ${long ? help : ''}` : ''}
      </span>
      {shown &&
        (size === 'lg' ? (
          <StateScreen tone="lilac" action={more}>
            {paws}
          </StateScreen>
        ) : (
          <div className="tg-loading-paws__inside">
            {paws}
            {more}
          </div>
        ))}
    </div>
  );
}
