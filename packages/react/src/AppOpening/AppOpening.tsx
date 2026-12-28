import { useEffect } from 'react';
import { emblemShape, logoGlyphs, logoShape } from '@ds/brand';
import { letterDelays, LogoTexts, useMessages, useOpening, type AppOpeningProps as CoreAppOpeningProps } from '@ds/core';
import { Spinner } from '../Spinner/Spinner.tsx';
import { Surface } from '../Surface/Surface.tsx';
import { cx } from '../internal/cx.ts';
import { EmblemGlyph } from '../internal/emblem.tsx';
import { useReducedMotion } from '../internal/reduced-motion.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface AppOpeningProps extends CoreAppOpeningProps, WebProps<HTMLDivElement> {}

const delays = letterDelays(logoGlyphs.length, emblemShape.own);

/** Marka filminin kısa hâli: amblem kalkar, basar, dev izine dönüşür; harfler tek tek yerine iner. Biçimler markanın dosyasındandır. */
export function AppOpening({ ready, onFinish, testID, className, id, ref }: AppOpeningProps) {
  const messages = useMessages(LogoTexts);
  const reduced = useReducedMotion();
  const { phase, skip } = useOpening({ ready, reduced, onFinish });
  useEffect(() => {
    if (phase !== 'playing') return;
    document.addEventListener('keydown', skip);
    return () => document.removeEventListener('keydown', skip);
  });
  return (
    <div ref={ref} id={id} className={cx('ds-app-opening', className)} data-testid={testID} data-phase={phase} data-still={reduced || undefined} onPointerDown={skip}>
      <Surface tone="brand" padding="none" fill>
        <div className="ds-app-opening__stage">
          {emblemShape.own && (
            <>
              <span className="ds-app-opening__print">
                <EmblemGlyph flat />
              </span>
              <span className="ds-app-opening__emblem">
                <EmblemGlyph flat />
              </span>
            </>
          )}
          <svg className="ds-app-opening__word" viewBox={logoShape.viewBox} fillRule={logoShape.fillRule} role="img" aria-label={messages.alt}>
            {logoGlyphs.map(({ part, d }, index) => (
              <path key={index} className="ds-app-opening__letter" data-part={part} d={d} style={{ animationDelay: `${delays[index]}ms` }} />
            ))}
          </svg>
          {/* Bir saniyeden kısa beklemede görünmez, süreyi kendisi tutar. */}
          {phase === 'waiting' && (
            <div className="ds-app-opening__wait">
              <Spinner />
            </div>
          )}
        </div>
      </Surface>
    </div>
  );
}
