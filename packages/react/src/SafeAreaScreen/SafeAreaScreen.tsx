import { screenEdges, type SafeAreaScreenProps as CoreSafeAreaScreenProps } from '@tofygo/core';
import { Surface } from '../Surface/Surface.tsx';
import { cx } from '../internal/cx.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface SafeAreaScreenProps extends CoreSafeAreaScreenProps, WebProps<HTMLDivElement> {}

export function SafeAreaScreen({ children, tone, paw, city, footer, width = 'default', edges = screenEdges, testID, className, id, ref }: SafeAreaScreenProps) {
  return (
    <Surface ref={ref} id={id} testID={testID} tone={tone} paw={paw} city={city} padding="none" fill className={cx('tg-safe-area-screen', className)}>
      <div className="tg-safe-area-screen__content" data-width={width} data-edges={edges.join(' ')} data-footer={footer ? true : undefined}>
        {children}
      </div>
      {footer}
    </Surface>
  );
}
