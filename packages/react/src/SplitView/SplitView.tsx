import { useLayoutEffect, useRef } from 'react';
import { SplitViewTexts, useFresh, useMessages, type SplitViewProps as CoreSplitViewProps } from '@ds/core';
import { ArrowLeftIcon } from '@ds/icons';
import { Button } from '../Button/Button.tsx';
import { Divider } from '../Divider/Divider.tsx';
import { cx } from '../internal/cx.ts';
import { toStart } from '../internal/pinned.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface SplitViewProps extends CoreSplitViewProps, WebProps<HTMLDivElement> {}

const isHidden = (element: HTMLElement | null) => element?.getClientRects().length === 0;

export function SplitView({ list, detail, listLabel, detailLabel, showDetail, onBack, listWidth = 'sm', testID, className, id, ref }: SplitViewProps) {
  const messages = useMessages(SplitViewTexts);
  const listBox = useRef<HTMLElement>(null);
  const detailBox = useRef<HTMLElement>(null);
  /** Listede en son odaklanan satır: ayrıntıdan dönünce odak oraya gider. */
  const place = useRef<HTMLElement>(null);
  const before = useRef(showDetail);

  // Yalnızca dar kapta: öbür sütun kaybolduysa odağın da yeri kaybolmuştur. İki sütunluyken odak yerinde kalır.
  useLayoutEffect(() => {
    if (before.current === showDetail) return;
    before.current = showDetail;
    const [shown, gone] = showDetail ? [detailBox.current, listBox.current] : [listBox.current, detailBox.current];
    if (!isHidden(gone)) return;
    const target = !showDetail && place.current?.isConnected ? place.current : shown;
    target?.focus();
    // Kaydırılmış listeden açılan ayrıntı, listenin kaldığı yerden değil başından görünür. Dönünce odak, basılan satırı geri getirir.
    if (showDetail && shown) toStart(shown);
  }, [showDetail]);

  const [, fresh] = useFresh(showDetail);
  return (
    <div ref={ref} id={id} className={cx('ds-split-view', 'ds-wide', className)} data-list={listWidth} data-detail={showDetail || undefined} data-fresh={fresh} data-testid={testID}>
      <div className="ds-split-view__row">
        <section
          ref={listBox}
          aria-label={listLabel}
          tabIndex={-1}
          className="ds-split-view__list"
          onFocus={(event) => {
            if (event.target !== event.currentTarget) place.current = event.target as HTMLElement;
          }}
        >
          {list}
        </section>
        <div className="ds-split-view__line">
          <Divider orientation="vertical" />
        </div>
        <section ref={detailBox} aria-label={detailLabel} tabIndex={-1} className="ds-split-view__detail">
          <div className="ds-split-view__back">
            <Button size="sm" variant="secondary" icon={ArrowLeftIcon} accessibilityLabel={messages.back(listLabel)} onPress={onBack}>
              {listLabel}
            </Button>
          </div>
          {detail}
        </section>
      </div>
    </div>
  );
}
