import { use } from 'react';
import { commonTexts, LinkTexts, useMessages, warnOnce, type ListItemProps as CoreListItemProps, type ListProps as CoreListProps } from '@ds/core';
import { CheckCircleIcon, ChevronRightIcon, ExternalLinkIcon } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';
import { useApp } from '../AppProvider/context.ts';
import { cx } from '../internal/cx.ts';
import { isOutside, linkClick } from '../internal/link.ts';
import { DescribesContext, ListContext } from '../internal/list.ts';
import { Mark } from '../internal/Mark.tsx';
import { usePress } from '../internal/press.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface ListProps extends CoreListProps, WebProps<HTMLUListElement> {}
export interface ListItemProps extends CoreListItemProps, WebProps {}

export function List({ children, label, divided, testID, className, id, ref }: ListProps) {
  const describes = use(DescribesContext);
  return (
    <ListContext value={true}>
      {/* Safari işareti kaldırılmış listeyi liste saymaz; rol bu yüzden açıkça yazılır. */}
      <ul ref={ref} id={id} role="list" aria-label={describes ? undefined : label} className={cx('ds-list', 'ds-wide', className)} data-divided={divided || undefined} data-testid={testID}>
        {children}
      </ul>
    </ListContext>
  );
}

export function ListItem({ title, description, icon, leading, trailing, onPress, href, selected, disabled, size, accessibilityLabel, testID, className, id, ref }: ListItemProps) {
  const messages = useMessages(LinkTexts);
  const common = useMessages(commonTexts);
  const { audience } = useApp();
  const Root = use(ListContext) ? 'li' : 'div';
  const outside = isOutside(href);
  const selectable = selected !== undefined;
  const { props } = usePress<HTMLElement>({ onPress, inactive: disabled, moment: selectable ? 'select' : 'tap' });

  // Çocuk uygulamanın dışına çıkmaz: satır okunur, basılmaz.
  const blocked = outside && audience === 'child';
  if (blocked) warnOnce(`link:${href}`, `Çocuk ekranında dış bağlantı açılmaz, satır basılmaz çizildi: ${href}. Satırı ParentGate arkasındaki yetişkin ekranına taşı.`);
  const address = blocked ? undefined : href;
  const Row = address !== undefined ? 'a' : onPress ? 'button' : 'div';
  const pressable = Row !== 'div';
  const leads = pressable && !selectable && !disabled;
  const hasTrailing = trailing !== undefined && trailing !== null && trailing !== false;

  const inside = (
    <>
      {selectable && <span className="ds-state" data-under data-visible={selected || undefined} />}
      {(leading || icon) && (
        <span className="ds-list-item__leading" data-tile={!leading || undefined}>
          {leading || <Icon icon={icon!} />}
        </span>
      )}
      <span className="ds-list-item__main">
        <span className="ds-list-item__body">
          <span className="ds-list-item__text">
            <span className="ds-list-item__title">{title}</span>
            {description && <span className="ds-list-item__description">{description}</span>}
          </span>
          {hasTrailing && <span className="ds-list-item__trailing">{trailing}</span>}
        </span>
        {selectable && <Mark icon={CheckCircleIcon} visible={selected} tone="primary" />}
        {leads && outside && <Icon icon={ExternalLinkIcon} tone="soft" />}
        {leads && !outside && (
          <span className="ds-list-item__arrow">
            <Icon icon={ChevronRightIcon} tone="soft" />
          </span>
        )}
      </span>
      {pressable && outside && <span className="ds-hidden">({messages.newTab})</span>}
      {!pressable && selected && <span className="ds-hidden">({common.selected})</span>}
    </>
  );
  const row = { className: cx('ds-list-item__row', pressable && 'ds-press'), 'data-selected': selected || undefined, 'data-disabled': disabled || undefined, 'aria-label': accessibilityLabel, 'aria-disabled': disabled || undefined };

  return (
    <Root ref={ref as never} id={id} className={cx('ds-list-item', 'ds-wide', className)} data-size={size} data-described={description ? '' : undefined} data-disabled={disabled || undefined} data-testid={testID}>
      {Row === 'a' && (
        <a
          {...props}
          {...row}
          // Kapalı satırın adresi yoktur: orta tuşla da açılmaz, ama odaklanır ve okunur.
          {...(disabled ? { role: 'link', tabIndex: 0 } : { href: address })}
          {...(outside && { target: '_blank', rel: 'noopener noreferrer' })}
          onClick={linkClick(onPress !== undefined, props.onClick)}
          aria-current={selected || undefined}
        >
          {inside}
        </a>
      )}
      {Row === 'button' && (
        <button {...props} {...row} type="button" aria-pressed={selected}>
          {inside}
        </button>
      )}
      {Row === 'div' && <div className={row.className}>{inside}</div>}
    </Root>
  );
}
