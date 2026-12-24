import type { ReactNode, Ref } from 'react';
import type { SurfacePaw, SurfaceTone } from '@tofygo/core';
import { Surface } from '../Surface/Surface.tsx';
import { cx } from './cx.ts';

export interface StateScreenProps {
  tone: SurfaceTone;
  paw?: SurfacePaw | undefined;
  /** Çizim ve cümle. */
  children: ReactNode;
  /** Alttaki tek iş. */
  action?: ReactNode;
  /** Çizim ve cümlenin en geniş hâli. Tek satırlık büyük başlığa `default` yer açar. */
  width?: 'narrow' | 'default' | undefined;
  /** Ekranın adını taşıyan öğe. Verilirse ekran adı okunan bir bölüm olur. */
  labelledBy?: string | undefined;
  className?: string | undefined;
  id?: string | undefined;
  testID?: string | undefined;
  ref?: Ref<HTMLElement> | undefined;
}

/** Tam ekran durumların ortak düzeni: tek renkli yüzey, ortada çizim ve cümle, altta tek buton. */
export function StateScreen({ tone, paw, children, action, width, labelledBy, className, id, testID, ref }: StateScreenProps) {
  return (
    <section ref={ref} id={id} className={cx('tg-state-screen', className)} data-testid={testID} aria-labelledby={labelledBy}>
      <Surface tone={tone} paw={paw} fill>
        <div className="tg-state-screen__body">
          <div className="tg-state-screen__main" data-width={width}>{children}</div>
          {action && <div className="tg-state-screen__action">{action}</div>}
        </div>
      </Surface>
    </section>
  );
}
