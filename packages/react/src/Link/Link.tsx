import { LinkTexts, useMessages, warnOnce, type LinkProps as CoreLinkProps } from '@ds/core';
import { ExternalLinkIcon } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';
import { useApp } from '../AppProvider/context.ts';
import { useDanger } from '../internal/adult-only.ts';
import { chain } from '../internal/chain.ts';
import { cx } from '../internal/cx.ts';
import { isOutside, linkClick } from '../internal/link.ts';
import { usePress } from '../internal/press.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface LinkProps extends CoreLinkProps, WebProps<HTMLAnchorElement> {}

export function Link({ children, href, onPress, tone = 'default', icon, external = isOutside(href), standalone, accessibilityLabel, testID, className, id, ref }: LinkProps) {
  const messages = useMessages(LinkTexts);
  const { audience } = useApp();
  const { props, presses } = usePress<HTMLAnchorElement>({ onPress, ref, id });
  useDanger(tone === 'danger', icon);

  // Çocuk uygulamanın dışına çıkmaz: yazı kalır, bağlantı olmaz.
  if (external && audience === 'child') {
    warnOnce(`link:${href}`, `Çocuk ekranında dış bağlantı açılmaz, yazı olarak çizildi: ${href}. Bağlantıyı ParentGate arkasındaki yetişkin ekranına taşı.`);
    return (
      <span ref={ref as never} id={id} className={className} data-testid={testID}>
        {children}
      </span>
    );
  }

  const note = external && `(${messages.newTab})`;
  return (
    <a
      {...props}
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      onClick={linkClick(href !== undefined && onPress !== undefined, props.onClick)}
      // Adresi olmayan `a` tarayıcı için bağlantı değildir: rolü, odağı ve Enter'ı burada verilir.
      onKeyDown={chain(props.onKeyDown, (event) => href === undefined && event.key === 'Enter' && event.currentTarget.click())}
      {...(href === undefined && { role: 'link', tabIndex: 0 })}
      className={cx('ds-link', standalone && 'ds-press', className)}
      data-standalone={standalone || undefined}
      data-tone={tone}
      data-in-app={onPress ? '' : undefined}
      data-testid={testID}
      aria-label={accessibilityLabel && note ? `${accessibilityLabel} ${note}` : accessibilityLabel}
    >
      {icon && (
        <span className="ds-link__lead" aria-hidden>
          <Icon icon={icon} tone="inherit" playKey={presses} />
          {'\u2060'}
        </span>
      )}
      {children}
      {external && (
        // U+2060: ok, yazının son kelimesinden ayrılıp tek başına alt satıra inmez.
        <span className="ds-link__icon" aria-hidden>
          {'\u2060'}
          <Icon icon={ExternalLinkIcon} tone="inherit" />
        </span>
      )}
      {note && <span className="ds-hidden">{note}</span>}
    </a>
  );
}
