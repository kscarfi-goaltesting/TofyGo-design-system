import { clampNumber, useLoadingDelay, type SkeletonProps as CoreSkeletonProps } from '@ds/core';
import { cx } from '../internal/cx.ts';
import { dissolving } from '../internal/moving.ts';
import { usePill } from '../internal/pill.ts';
import { useMergedRef } from '../internal/refs.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface SkeletonProps extends CoreSkeletonProps, WebProps<HTMLDivElement> {}

export function Skeleton({ kind = 'text', shape, count: rows = kind === 'text' ? 3 : 1, label, testID, className, id, ref }: SkeletonProps) {
  const count = clampNumber(rows, { min: 1 });
  const pill = usePill(shape);
  // Bölge boş doğar, yazısı sonra gelir: ekran okuyucu yalnızca değişen yazıyı söyler. İçerik bir saniyede gelirse hiç konuşmaz.
  const waiting = useLoadingDelay(true) === 'waiting';
  const root = useMergedRef(ref, dissolving);
  // Yazının, resmin ve satırın yeri kabın enindedir. Profil resminin ve butonun kendi eni vardır, yan yana dizide kalan yeri almaz.
  const wide = kind !== 'avatar' && kind !== 'button';
  return (
    <div ref={root} id={id} className={cx('ds-skeleton', wide && 'ds-wide', kind === 'button' && pill, className)} data-kind={kind} data-long={!waiting || undefined} data-testid={testID} {...(label ? { role: 'status' } : { 'aria-hidden': true })}>
      {Array.from({ length: kind === 'text' || kind === 'row' ? count : 1 }, (_, index) =>
        kind === 'text' || kind === 'heading' ? (
          <span key={index} className="ds-skeleton__line" data-last={(count > 1 && index === count - 1) || undefined} />
        ) : kind === 'row' ? (
          <span key={index} className="ds-skeleton__row">
            <span className="ds-skeleton__block" />
            <span className="ds-skeleton__text">
              <span className="ds-skeleton__line" data-part="title" />
              <span className="ds-skeleton__line" data-part="description" />
            </span>
          </span>
        ) : (
          <span key={index} className="ds-skeleton__block" />
        ),
      )}
      {label && <span className="ds-hidden">{waiting ? '' : label}</span>}
    </div>
  );
}
