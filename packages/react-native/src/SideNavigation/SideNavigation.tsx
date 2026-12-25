import { use, useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, View, type HostInstance } from 'react-native';
import { SafeAreaInsetsContext } from 'react-native-safe-area-context';
import { NavigationBarTexts, SideNavigationTexts, useControllableState, useMessages, type SideNavigationProps as CoreSideNavigationProps } from '@ds/core';
import { SidebarCloseIcon, SidebarOpenIcon } from '@ds/icons';
import { useTokens } from '../AppProvider/context.ts';
import { moveFocus } from '../internal/announce.ts';
import { RowContext } from '../internal/container.tsx';
import { useEdges } from '../internal/edges.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { NavigationButton, useNavigationSize } from '../internal/navigation.tsx';

export interface SideNavigationProps extends CoreSideNavigationProps, NativeProps {}

export function SideNavigation({ label, items, value, onChange, collapsed, defaultCollapsed = false, onCollapsedChange, header, footer, size: asked, testID, style, ref }: SideNavigationProps) {
  const t = useTokens();
  const navigationBarMessages = useMessages(NavigationBarTexts);
  const messages = useMessages(SideNavigationTexts);
  const size = useNavigationSize(asked);
  const insets = use(SafeAreaInsetsContext);
  const { scrolls, view } = useEdges(true);
  const [isCollapsed, setCollapsed] = useControllableState({ value: collapsed, defaultValue: defaultCollapsed, onChange: onCollapsedChange });
  // Kelimeler ilk çizimde değil, yalnızca menü genişleyince belirir.
  const [first] = useState(isCollapsed);
  const [changed, setChanged] = useState(false);
  if (!changed && first !== isCollapsed) setChanged(true);

  // Dar menüde buton ipucunun içine girer ve yeniden kurulur: okuyucunun imleci onunla birlikte gider.
  const toggle = useRef<HostInstance>(null);
  const toggled = useRef(false);
  useEffect(() => {
    if (toggled.current) moveFocus(toggle.current);
    toggled.current = false;
  }, [isCollapsed]);

  const token = t.sideNavigation;
  const height = token.height[size];
  const line = t.lineWidth.divider;
  const [start, top, bottom] = [Math.max(token.padding, insets?.left ?? 0), Math.max(token.padding, insets?.top ?? 0), Math.max(token.padding, insets?.bottom ?? 0)];
  const row = { collapsed: isCollapsed, entering: changed && !isCollapsed, height, inset: token.itemInset, padding: token.itemPadding[size], gap: token.iconGap[size] };
  return (
    <View
      ref={ref}
      testID={testID}
      style={[
        styles.menu,
        // Daralınca satır kare olur; ikon yerinden oynamaz. Genişlik canlanmaz.
        { width: (isCollapsed ? height + 2 * token.padding + line : token.width) + start - token.padding, borderRightWidth: line, borderRightColor: t.navigation.border, backgroundColor: t.navigation.fill },
        style,
      ]}
    >
      <RowContext value={false}>
        {/* Sığan menüde çubuk çizilmez: telefon menüyü ve içini ayrı ayrı piksele yuvarlar, bir piksellik fark bile Android'de boydan boya gri çubuk gösterir. */}
        <ScrollView {...view} showsVerticalScrollIndicator={scrolls} contentContainerStyle={[styles.content, { gap: token.sectionGap, paddingTop: top, paddingBottom: bottom, paddingLeft: start, paddingRight: token.padding }]}>
          {header && <View style={[styles.header, { minHeight: height, paddingHorizontal: isCollapsed ? 0 : row.padding }, isCollapsed && styles.centered]}><RowContext value>{header}</RowContext></View>}
          <View role="tablist" aria-label={label ?? navigationBarMessages.label} style={{ gap: token.gap }}>
            {items.map(({ id, icon, selectedIcon, label: name, notice }) => (
              <NavigationButton key={id} {...row} icon={(id === value && selectedIcon) || icon} label={name} notice={notice} selected={id === value} onPress={() => onChange?.(id)} type={token.type[size]} />
            ))}
          </View>
          {((footer && !isCollapsed) || onCollapsedChange) && (
            <View style={[styles.end, { gap: token.gap }]}>
              {/* Logo, ikonlar ve alt bölüm tek çizgide başlar; basılan satırın zemini yastıkla aynı yerde biter. */}
              {footer && !isCollapsed && <View style={{ gap: token.gap, paddingHorizontal: row.padding }}>{footer}</View>}
              {/* Buton altta, ikonların hizasında durur: menü daralınca yerinden oynamaz, art arda basılabilir. */}
              {onCollapsedChange && (
                <NavigationButton
                  {...row}
                  ref={toggle}
                  icon={isCollapsed ? SidebarOpenIcon : SidebarCloseIcon}
                  label={isCollapsed ? messages.expand : messages.collapse}
                  onPress={() => {
                    toggled.current = true;
                    setCollapsed(!isCollapsed);
                  }}
                  type={token.toggleType}
                />
              )}
            </View>
          )}
        </ScrollView>
      </RowContext>
    </View>
  );
}

const styles = StyleSheet.create({
  menu: { flexShrink: 0, alignSelf: 'stretch', maxHeight: '100%' },
  content: { flexGrow: 1 },
  header: { flexDirection: 'row', alignItems: 'center' },
  centered: { justifyContent: 'center' },
  end: { marginTop: 'auto' },
});
