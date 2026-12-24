import { useRef } from 'react';
import { NavigationBarTexts, useMessages, warnOnce, type NavigationBarProps as CoreNavigationBarProps } from '@tofygo/core';
import { cx } from '../internal/cx.ts';
import { NavigationList, useNavigationSize } from '../internal/navigation.tsx';
import { usePinned } from '../internal/pinned.ts';
import { useMergedRef } from '../internal/refs.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface NavigationBarProps extends CoreNavigationBarProps, WebProps {}

export function NavigationBar({ label, items, value, onChange, size: asked, testID, className, id, ref }: NavigationBarProps) {
  const messages = useMessages(NavigationBarTexts);
  const size = useNavigationSize(asked);
  const bar = useRef<HTMLElement>(null);
  usePinned(bar);
  warnOnce((items.length < 3 || items.length > 5) && 'NavigationBar:items', `NavigationBar üç ile beş öğe taşır, ${items.length} öğe verildi. Fazlası sayfanın içinde durur.`);
  return (
    <nav ref={useMergedRef(bar, ref)} id={id} aria-label={label ?? messages.label} className={cx('tg-navigation-bar', className)} data-size={size} data-testid={testID}>
      <NavigationList items={items} value={value} onChange={onChange} iconSize={size === 'lg' ? 'md' : 'sm'} className="tg-navigation-bar__list" />
    </nav>
  );
}
