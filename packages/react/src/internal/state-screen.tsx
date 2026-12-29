import type { ReactNode, Ref } from 'react';
import type { SurfaceTone } from '@ds/core';
import { Surface } from '../Surface/Surface.tsx';
import { cx } from './cx.ts';

export interface StateScreenProps {
  tone: SurfaceTone;
  /** Çizim: karakter, damga ya da ikonun yeri. Yatay telefonda cümlenin yanına geçer. */
  art?: ReactNode;
  /** Çizim tam ekran karakterdir (`xl`): cümle ile butondan kalan yere sığar. */
  figure?: boolean | undefined;
  /** Cümle ve yanındaki küçük parçalar. */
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
export function StateScreen({ tone, art, figure, children, action, width, labelledBy, className, id, testID, ref }: StateScreenProps) {
  return (
    <section ref={ref} id={id} className={cx('ds-state-screen', className)} data-testid={testID} aria-labelledby={labelledBy}>
      <Surface tone={tone} fill>
        <div className="ds-state-screen__body" data-width={width}>
          {art && (
            <div className="ds-state-screen__art" data-figure={figure || undefined}>
              {art}
            </div>
          )}
          <div className="ds-state-screen__side">
            <div className="ds-state-screen__main">{children}</div>
            {action && <div className="ds-state-screen__action">{action}</div>}
          </div>
        </div>
      </Surface>
    </section>
  );
}
