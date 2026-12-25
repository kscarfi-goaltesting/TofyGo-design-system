import { useLayoutEffect, useRef, useState } from 'react';
import { NavigationBarTexts, SideNavigationTexts, useControllableState, useMessages, type SideNavigationProps as CoreSideNavigationProps } from '@ds/core';
import { SidebarCloseIcon, SidebarOpenIcon } from '@ds/icons';
import { cx } from '../internal/cx.ts';
import { NavigationButton, NavigationList, useNavigationSize } from '../internal/navigation.tsx';
import type { WebProps } from '../internal/web-props.ts';

export interface SideNavigationProps extends CoreSideNavigationProps, WebProps {}

export function SideNavigation({ label, items, value, onChange, collapsed, defaultCollapsed = false, onCollapsedChange, header, footer, size: asked, testID, className, id, ref }: SideNavigationProps) {
  const navigationBarMessages = useMessages(NavigationBarTexts);
  const messages = useMessages(SideNavigationTexts);
  const size = useNavigationSize(asked);
  const [isCollapsed, setCollapsed] = useControllableState({ value: collapsed, defaultValue: defaultCollapsed, onChange: onCollapsedChange });
  // Kelimeler ilk çizimde değil, yalnızca menü genişleyince belirir.
  const [first] = useState(isCollapsed);
  const [changed, setChanged] = useState(false);
  if (!changed && first !== isCollapsed) setChanged(true);
  // Dar menüde buton ipucunun içine girer ve yeniden kurulur: odak onunla birlikte gider.
  const toggle = useRef<HTMLElement>(null);
  const toggled = useRef(false);
  useLayoutEffect(() => {
    if (toggled.current) toggle.current?.focus({ preventScroll: true });
    toggled.current = false;
  }, [isCollapsed]);
  const row = { collapsed: isCollapsed, entering: changed && !isCollapsed };
  return (
    <nav ref={ref} id={id} aria-label={label ?? navigationBarMessages.label} className={cx('ds-side-navigation', className)} data-size={size} data-collapsed={isCollapsed || undefined} data-testid={testID}>
      <div className="ds-side-navigation__inside">
        {header && <div className="ds-side-navigation__header">{header}</div>}
        <NavigationList items={items} value={value} onChange={onChange} {...row} className="ds-side-navigation__list" />
        {((footer && !isCollapsed) || onCollapsedChange) && (
          <div className="ds-side-navigation__end">
            {footer && !isCollapsed && <div className="ds-side-navigation__footer">{footer}</div>}
            {/* Buton altta, ikonların hizasında durur: menü daralınca yerinden oynamaz, art arda basılabilir. */}
            {onCollapsedChange && (
              <NavigationButton
                ref={toggle}
                icon={isCollapsed ? SidebarOpenIcon : SidebarCloseIcon}
                label={isCollapsed ? messages.expand : messages.collapse}
                onPress={() => {
                  toggled.current = true;
                  setCollapsed(!isCollapsed);
                }}
                {...row}
                className="ds-side-navigation__toggle"
              />
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
