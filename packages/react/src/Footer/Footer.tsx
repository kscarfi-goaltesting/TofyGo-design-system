import type { FooterProps as CoreFooterProps } from '@ds/core';
import { Grid } from '../Grid/Grid.tsx';
import { Heading } from '../Heading/Heading.tsx';
import { Link } from '../Link/Link.tsx';
import { Logo } from '../Logo/Logo.tsx';
import { Surface } from '../Surface/Surface.tsx';
import { useAdultOnly } from '../internal/adult-only.ts';
import { cx } from '../internal/cx.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface FooterProps extends CoreFooterProps, WebProps {}

export function Footer({ groups = [], legal, children, logo, testID, className, id, ref }: FooterProps) {
  useAdultOnly('Footer');
  const linked = groups.length > 0;
  // Geniş kapta logo yan sütunda, öbekler onun yanında durur. Logo yoksa sütun da yoktur.
  const beside = (linked && logo) || undefined;
  return (
    <footer ref={ref} id={id} className={cx('ds-footer', className)} data-testid={testID}>
      <Surface tone="calm" padding="none">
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
          {(children || legal) && (
            <div className="ds-footer__end" data-beside={beside}>
              {children && <div className="ds-footer__extra">{children}</div>}
              {legal && <p className="ds-footer__legal">{legal}</p>}
            </div>
          )}
        </div>
      </Surface>
    </footer>
  );
}
