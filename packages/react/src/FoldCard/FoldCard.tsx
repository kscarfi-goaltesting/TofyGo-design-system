import { useLayoutEffect, useRef } from 'react';
import { FoldCardTexts, useFresh, useMessages, type FoldCardProps as CoreFoldCardProps } from '@ds/core';
import { Button } from '../Button/Button.tsx';
import { cx } from '../internal/cx.ts';
import { folding, swapping } from '../internal/moving.ts';
import { SurfaceContext } from '../internal/surface.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface FoldCardProps extends CoreFoldCardProps, WebProps<HTMLDivElement> {}

export function FoldCard({ label, summary, children, open, onOpenChange, below, testID, className, id, ref }: FoldCardProps) {
  const messages = useMessages(FoldCardTexts);
  const card = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const motion = useRef<ReturnType<typeof folding>>(null);
  const before = useRef(open);
  const [turn, fresh] = useFresh(open);

  useLayoutEffect(() => {
    // Hareketi bilmeyen test ortamında kart yine katlanır.
    if (!card.current?.animate) return;
    motion.current = folding(card.current);
    return () => motion.current?.end();
  }, []);

  useLayoutEffect(() => {
    if (before.current === open) return;
    before.current = open;
    const [shown, gone] = open ? [content.current!, row.current!] : [row.current!, content.current!];
    motion.current?.turn(gone, shown);
    // Odak kartın içindeyse yeri saklandı. Safari basılan butona odak vermez, orada odak sayfadadır.
    const { activeElement, body } = document;
    if (!activeElement || activeElement === body || gone.contains(activeElement)) shown.focus({ preventScroll: true });
  }, [open]);

  return (
    <div ref={ref} id={id} className={cx('ds-fold-card', className)} data-testid={testID}>
      <div ref={card} className="ds-fold-card__card" data-folded={!open || undefined}>
        <SurfaceContext value={null}>
          <div ref={row} role="group" aria-label={label} tabIndex={-1} inert={open} className="ds-fold-card__row">
            <p className="ds-fold-card__summary">
              <span className="ds-fold-card__parts">
                {summary.map((part, index) => (
                  <span key={index} className="ds-fold-card__part">
                    {part}{' '}
                  </span>
                ))}
              </span>
            </p>
            <Button variant="secondary" accessibilityLabel={messages.changeLabel(label)} onPress={() => onOpenChange(true)}>
              {messages.change}
            </Button>
          </div>
          <div ref={content} role="group" aria-label={label} tabIndex={-1} inert={!open} className="ds-fold-card__content">
            {children}
          </div>
        </SurfaceContext>
      </div>
      {below && (
        <div key={turn} ref={swapping} className="ds-fold-card__below" data-entering={fresh}>
          {below}
        </div>
      )}
    </div>
  );
}
