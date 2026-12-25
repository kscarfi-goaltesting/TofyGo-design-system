import { emblemShape } from '@ds/brand';
import type { FooterProps as CoreFooterProps } from '@ds/core';
import { Grid } from '../Grid/Grid.tsx';
import { Heading } from '../Heading/Heading.tsx';
import { Link } from '../Link/Link.tsx';
import { Logo } from '../Logo/Logo.tsx';
import { Surface } from '../Surface/Surface.tsx';
import { useAdultOnly } from '../internal/adult-only.ts';
import { cx } from '../internal/cx.ts';
import { EmblemGlyph } from '../internal/emblem.tsx';
import type { WebProps } from '../internal/web-props.ts';

export interface FooterProps extends CoreFooterProps, WebProps {}

export function Footer({ groups = [], legal, children, logo, testID, className, id, ref }: FooterProps) {
  useAdultOnly('Footer');
  const linked = groups.length > 0;
  // Geniş kapta logo ile iz yan sütunda, öbekler onun yanında durur. Yan sütuna girecek bir şey yoksa sütun da yoktur.
  const print = emblemShape.own || undefined;
  const beside = (linked && (logo || print)) || undefined;
  return (
    <footer ref={ref} id={id} className={cx('ds-footer', className)} data-testid={testID}>
      <Surface tone="calm" padding="none">
        {print && (
          <div className="ds-footer__print" data-beside={beside}>
            <EmblemGlyph flat />
          </div>
        )}
        <div className="ds-footer__body" data-beside={beside}>
          {logo && <Logo className="ds-footer__logo" />}
          {linked && (
            <Grid itemWidth="sm" gap="lg" className="ds-footer__groups">
              {groups.map(({ title, links }) => (
                <nav key={title} aria-label={title} className="ds-footer__group">
                  <Heading level={2} size="card">
                    {title}
                  </Heading>
                  <ul role="list" className="ds-footer__links">
                    {links.map(({ label, ...link }) => (
                      <li key={label}>
                        <Link {...link} standalone>
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              ))}
            </Grid>
          )}
          {/* Yazı verilmese de izin yeri ayrılır: son öbeğin bağlantıları izin üstüne gelmez. */}
          {(children || legal || print) && (
            <div className="ds-footer__end" data-beside={beside} data-print={print}>
              {children && <div className="ds-footer__extra">{children}</div>}
              {legal && <p className="ds-footer__legal">{legal}</p>}
            </div>
          )}
        </div>
      </Surface>
    </footer>
  );
}
