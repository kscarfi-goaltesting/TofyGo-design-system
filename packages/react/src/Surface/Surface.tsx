import { use, useMemo } from 'react';
import { emblemShape } from '@ds/brand';
import { cardTones, denseTones, litTones, solidTones, surfaceThemes, type SurfaceProps as CoreSurfaceProps } from '@ds/core';
import { AppContext, useApp } from '../AppProvider/context.ts';
import { cx } from '../internal/cx.ts';
import { EmblemGlyph } from '../internal/emblem.tsx';
import { EmblemWindow } from '../internal/emblem-window.tsx';
import { SurfaceContext } from '../internal/surface.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface SurfaceProps extends CoreSurfaceProps, WebProps<HTMLDivElement> {}

export function Surface({ children, tone = 'page', emblem = 'none', city, padding = 'lg', rounded, fill, testID, className, id, ref }: SurfaceProps) {
  const outer = useApp();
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
      className={cx('ds-surface', className)}
      data-tone={tone}
      data-lit={lit || undefined}
      data-plain={plain || undefined}
      data-padding={plain ? 'none' : padding}
      data-rounded={(rounded && !plain) || undefined}
      data-fill={fill || undefined}
      data-testid={testID}
    >
      {/* Amblemi olmayan markada köşeye iz basılmaz. Şehir penceresi iş görür, her markada durur. */}
      {emblem !== 'none' && !plain && (city !== undefined || emblemShape.own) && (
        <div className="ds-surface__emblem" data-corner={emblem}>
          {city ? <EmblemWindow city={city} /> : <EmblemGlyph flat />}
        </div>
      )}
      <AppContext value={inner}>
        <div className="ds-surface__content ds-scope" data-solid={denseTones.includes(tone) ? 'dense' : solid || undefined} data-theme={theme ?? (solid || cardTones.includes(tone) ? outer.theme : undefined)}>
          <SurfaceContext value={tone}>{children}</SurfaceContext>
        </div>
      </AppContext>
    </div>
  );
}
