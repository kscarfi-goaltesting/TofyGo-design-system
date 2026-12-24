import type { Ref } from 'react';
import { LinkTexts, useMessages, warnOnce, type IconSize, type NavigationBarSize, type NavigationItem } from '@tofygo/core';
import type { IconData } from '@tofygo/icons';
import { Icon } from '../Icon/Icon.tsx';
import { Indicator } from '../Indicator/Indicator.tsx';
import { Tooltip } from '../Tooltip/Tooltip.tsx';
import { useTofy } from '../TofyProvider/context.ts';
import { cx } from './cx.ts';
import { isOutside, linkClick } from './link.ts';
import { usePress } from './press.ts';

/** Boy verilmezse kitle belirler: çocuğun ikonu ve dokunma yeri daha büyüktür. */
export function useNavigationSize(size: NavigationBarSize | undefined): NavigationBarSize {
  const { audience } = useTofy();
  return size ?? (audience === 'child' ? 'lg' : 'md');
}

interface NavigationButtonProps {
  icon: IconData;
  label: string;
  iconSize?: IconSize | undefined;
  onPress?: (() => void) | undefined;
  selected?: boolean | undefined;
  notice?: string | undefined;
  href?: string | undefined;
  /** Kelime görünmez, adı fareyle ya da odakla açılır. */
  collapsed?: boolean | undefined;
  /** Menü az önce genişledi: kelime belirir. */
  entering?: boolean | undefined;
  className?: string | undefined;
  ref?: Ref<HTMLElement> | undefined;
}

/**
 * Menünün bir satırı: yastık, ikon ve kelime. NavigationBar'da alt alta, SideNavigation'da yan yana durur;
 * yerleşimi içinde durduğu menünün değişkenleri belirler.
 */
export function NavigationButton({ icon, label, iconSize, onPress, selected, notice, href, collapsed = false, entering, className, ref }: NavigationButtonProps) {
  const messages = useMessages(LinkTexts);
  const { audience } = useTofy();
  const outside = isOutside(href);
  const blocked = outside && audience === 'child';
  if (blocked) warnOnce(`link:${href}`, `Çocuk ekranında dış bağlantı açılmaz, menü öğesi buton olarak çizildi: ${href}.`);

  const inside = <Row {...{ icon, label, iconSize, onPress, selected, notice, collapsed, entering, className, ref }} href={blocked ? undefined : href} outside={outside && !blocked ? messages.newTab : undefined} />;
  return collapsed ? (
    <Tooltip content={label} placement="end">
      {inside}
    </Tooltip>
  ) : (
    inside
  );
}

/** Kendi bileşenidir: Tooltip'in bağını `usePress` burada okur. */
function Row({ icon, label, iconSize, onPress, selected = false, notice, href, outside, collapsed, entering, className, ref }: NavigationButtonProps & { outside: string | undefined }) {
  const { props, presses } = usePress<HTMLElement>({ onPress, ref });
  const shared = {
    ...props,
    className: cx('tg-navigation__item tg-press', className),
    'data-selected': selected || undefined,
    'aria-current': selected ? ('page' as const) : undefined,
    // Açıklama adın aynısıdır; okuyucu iki kez söylemesin.
    'aria-describedby': undefined,
  };
  const spoken = [notice, outside].filter(Boolean).join(', ');
  const inside = (
    <>
      <span className="tg-navigation__pillow" />
      {/* Noktanın sözü kelimeden sonra okunur: "Passport (New stamp)". */}
      <span className="tg-navigation__icon" aria-hidden="true">
        <Indicator label={notice ?? ''} size="sm" visible={notice !== undefined}>
          <Icon icon={icon} size={iconSize} tone="inherit" playKey={presses} />
        </Indicator>
      </span>
      <span className={collapsed ? 'tg-hidden' : 'tg-navigation__label'} data-entering={entering || undefined}>
        {label}
      </span>
      {spoken && <span className="tg-hidden">({spoken})</span>}
    </>
  );
  return href === undefined ? (
    <button {...shared} type="button">
      {inside}
    </button>
  ) : (
    <a {...shared} href={href} {...(outside && { target: '_blank', rel: 'noopener noreferrer' })} onClick={linkClick(onPress !== undefined, props.onClick)}>
      {inside}
    </a>
  );
}

export interface NavigationListProps {
  items: readonly NavigationItem[];
  value: string;
  onChange: ((id: string) => void) | undefined;
  iconSize?: IconSize | undefined;
  collapsed?: boolean | undefined;
  entering?: boolean | undefined;
  className?: string | undefined;
}

/** İki menünün ortak öğe listesi. */
export function NavigationList({ items, value, onChange, className, ...row }: NavigationListProps) {
  return (
    // Safari işareti kaldırılmış listeyi liste saymaz; rol bu yüzden açıkça yazılır.
    <ul role="list" className={cx('tg-navigation', className)}>
      {items.map(({ id, icon, selectedIcon, ...item }) => (
        <li key={id} className="tg-navigation__cell">
          <NavigationButton {...item} {...row} icon={(id === value && selectedIcon) || icon} selected={id === value} onPress={onChange && (() => onChange(id))} />
        </li>
      ))}
    </ul>
  );
}
