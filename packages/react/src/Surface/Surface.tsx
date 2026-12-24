import { use, useMemo } from 'react';
import { litTones, solidTones, surfaceThemes, type SurfaceProps as CoreSurfaceProps } from '@tofygo/core';
import { TofyContext, useTofy } from '../TofyProvider/context.ts';
import { cx } from '../internal/cx.ts';
import { PawGlyph } from '../internal/paw.tsx';
import { PawWindow } from '../internal/paw-window.tsx';
import { SurfaceContext } from '../internal/surface.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface SurfaceProps extends CoreSurfaceProps, WebProps<HTMLDivElement> {}

export function Surface({ children, tone = 'morning', paw = 'none', city, padding = 'lg', rounded, fill, testID, className, id, ref }: SurfaceProps) {
  const outer = useTofy();
  const solid = solidTones.includes(tone);
  // Aynı tondaki yüzeyin içinde kart görünmez, yalnızca açıklanamayan bir girinti bırakır: zemin, köşe, iç boşluk ve iz dıştakinindir.
  const plain = use(SurfaceContext) === tone && padding !== 'none';
  const lit = !fill && !plain && litTones.includes(tone);
  const theme = lit ? 'light' : surfaceThemes[tone];
  const inner = useMemo(() => (theme ? { ...outer, theme } : outer), [outer, theme]);
  return (
    <div
      ref={ref}
      id={id}
      className={cx('tg-surface', className)}
      data-tone={tone}
      data-lit={lit || undefined}
      data-plain={plain || undefined}
      data-padding={plain ? 'none' : padding}
      data-rounded={(rounded && !plain) || undefined}
      data-fill={fill || undefined}
      data-testid={testID}
    >
      {paw !== 'none' && !plain && (
        <div className="tg-surface__paw" data-corner={paw}>
          {city ? <PawWindow city={city} /> : <PawGlyph flat />}
        </div>
      )}
      <TofyContext value={inner}>
        <div className="tg-surface__content tg-scope" data-solid={solid || undefined} data-theme={theme ?? (solid ? outer.theme : undefined)}>
          <SurfaceContext value={tone}>{children}</SurfaceContext>
        </div>
      </TofyContext>
    </div>
  );
}
