import { useRef } from 'react';
import { screenEdges, type SafeAreaScreenProps as CoreSafeAreaScreenProps } from '@ds/core';
import { Surface } from '../Surface/Surface.tsx';
import { cx } from '../internal/cx.ts';
import { usePinned } from '../internal/pinned.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface SafeAreaScreenProps extends CoreSafeAreaScreenProps, WebProps<HTMLDivElement> {}

export function SafeAreaScreen({ children, tone, emblem, city, banner, footer, width = 'default', edges = screenEdges, testID, className, id, ref }: SafeAreaScreenProps) {
  const bars = useRef<HTMLDivElement>(null);
  usePinned(bars, !!footer);
  return (
    <Surface ref={ref} id={id} testID={testID} tone={tone} emblem={emblem} city={city} padding="none" fill className={cx('ds-safe-area-screen', className)}>
      {banner && (
        <div className="ds-safe-area-screen__banner" data-edges={edges.join(' ')}>
          {banner}
        </div>
      )}
      <div className="ds-safe-area-screen__content" data-width={width} data-edges={edges.join(' ')} data-banner={banner ? true : undefined} data-footer={footer ? true : undefined}>
        {children}
      </div>
      {footer && (
        <div ref={bars} className="ds-safe-area-screen__footer" data-width={width}>
          {footer}
        </div>
      )}
    </Surface>
  );
}
