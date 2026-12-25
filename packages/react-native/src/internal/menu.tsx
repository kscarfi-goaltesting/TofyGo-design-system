import type { Ref, RefObject } from 'react';
import { Platform, StyleSheet, Text, View, type AccessibilityProps, type HostInstance, type Role, type StyleProp, type ViewStyle } from 'react-native';
import { menuGroups, type MenuAction, type MenuEntry, type MenuSize } from '@ds/core';
import { CheckIcon } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { useDanger } from './adult-only.ts';
import { InkContext } from './ink.ts';
import { Mark } from './Mark.tsx';
import { AnchoredLayer } from './overlay.tsx';
import { PressBox } from './press.tsx';

export interface MenuLayerProps {
  /** Menüyü açan buton. */
  button: RefObject<HostInstance | null>;
  label: string;
  items: readonly MenuEntry[];
  size: MenuSize;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  align?: 'start' | 'end' | undefined;
  testID?: string | undefined;
  style?: StyleProp<ViewStyle>;
  ref?: Ref<HostInstance> | undefined;
}

/** Native işaret kutusunu bilir, web görünümü menüye özel rolü ister. */
const choiceRole = (Platform.OS === 'web' ? 'menuitemcheckbox' : 'checkbox') as Role;

/** DropdownMenu ile ContextMenu'nün açılan menüsü. Dar pencerede alttan gelir. */
export function MenuLayer({ button, label, items, size, open, onOpenChange, align = 'start', testID, style, ref }: MenuLayerProps) {
  const t = useTokens();
  const groups = menuGroups(items);
  const risky = groups.flatMap((group) => group.items).find((item) => item.tone === 'danger');
  useDanger(risky !== undefined, risky?.icon);
  const hasIcons = groups.some((group) => group.items.some((item) => item.icon));
  const press = (item: MenuAction) => {
    // Seçim satırları birkaçı birden değişebilsin diye menüyü kapatmaz.
    if (item.selected === undefined) onOpenChange(false);
    item.onPress();
  };
  return (
    <AnchoredLayer ref={ref} testID={testID} style={style} list anchor={{ ref: button, isOpen: open, onOpenChange }} title={label} align={align} width={t.menu.width[size]}>
      <View role="menu" aria-label={label}>
        {groups.map((group, index) => (
          <View key={group.id} role="group" aria-label={group.heading} style={index > 0 && { marginTop: t.option.groupGap, paddingTop: t.option.groupGap, borderTopWidth: t.lineWidth.divider, borderTopColor: t.option.line }}>
            {group.heading && <Text style={[t.option.heading, { color: t.option.text.soft, paddingHorizontal: t.option.padding[size], paddingVertical: t.option.paddingBlock }]}>{group.heading}</Text>}
            {group.items.map((item) => {
              const danger = item.tone === 'danger';
              const state: AccessibilityProps = group.isChoice ? { 'aria-checked': item.selected === true } : {};
              return (
                <PressBox
                  key={item.id}
                  role={group.isChoice ? choiceRole : 'menuitem'}
                  {...state}
                  aria-label={item.label}
                  onPress={() => press(item)}
                  inactive={item.disabled}
                  moment={group.isChoice ? 'select' : 'tap'}
                  still
                  pressedFill={danger ? t.option.dangerPressed : t.option.pressed}
                  radius={t.option.radius}
                  style={[styles.row, { minHeight: Math.max(t.option.height[size], t.size.touch), gap: t.option.gap[size], paddingHorizontal: t.option.padding[size], paddingVertical: t.option.paddingBlock }]}
                >
                  {hasIcons && (
                    <View style={{ width: t.size.icon.sm }}>
                      {item.icon && (
                        <InkContext value={item.disabled ? t.option.icon.disabled : danger ? t.option.icon.danger : t.option.icon.default}>
                          <Icon icon={item.icon} tone="inherit" />
                        </InkContext>
                      )}
                    </View>
                  )}
                  <Text style={[danger ? t.option.strong[size] : t.option.type[size], styles.text, { color: item.disabled ? t.option.text.disabled : danger ? t.option.text.danger : t.option.text.default }]}>{item.label}</Text>
                  {group.isChoice && <Mark icon={CheckIcon} visible={item.selected === true} tone="primary" />}
                </PressBox>
              );
            })}
          </View>
        ))}
      </View>
    </AnchoredLayer>
  );
}

const styles = StyleSheet.create({ row: { flexDirection: 'row', alignItems: 'center' }, text: { flex: 1 } });
