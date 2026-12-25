import { useMoment } from '@ds/core';
import { use, useRef, useState } from 'react';
import { Pressable, StyleSheet, View, type HostInstance } from 'react-native';
import type { ContextMenuProps as CoreContextMenuProps } from '@ds/core';
import { MoreVerticalIcon } from '@ds/icons';
import { IconButton } from '../IconButton/IconButton.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { restOfRow } from '../internal/container.tsx';
import { ListContext } from '../internal/list.ts';
import { MenuLayer } from '../internal/menu.tsx';
import type { NativeProps } from '../internal/native-props.ts';
import { TriggerProvider } from '../internal/trigger.tsx';

export interface ContextMenuProps extends CoreContextMenuProps, NativeProps {}

export function ContextMenu({ children, label, items, size = 'md', testID, style, ref }: ContextMenuProps) {
  const t = useTokens();
  const moment = useMoment();
  const [open, setOpen] = useState(false);
  const button = useRef<HostInstance>(null);
  const listed = use(ListContext);
  const hold = () => {
    moment('hold');
    setOpen(true);
  };
  return (
    <View ref={ref} testID={testID} role={listed ? 'listitem' : undefined} style={[styles.row, { gap: t.space.xs }, style]}>
      {/* İçerikte basılan bir öğe varsa uzun basmayı o duyar, yoksa bu kutu. Ekran okuyucu görünen butonu kullanır. */}
      <Pressable android_disableSound accessible={false} focusable={false} onLongPress={hold} style={styles.content}>
        <TriggerProvider value={{ onLongPress: hold }}>
          {/* Listenin içinde satırın yerini menü tutar; sarılan ListItem ikinci bir satır saymaz. */}
          <ListContext value={false}>{children}</ListContext>
        </TriggerProvider>
      </Pressable>
      <TriggerProvider value={{ ref: button, onPress: () => setOpen(!open), props: { 'aria-expanded': open } }}>
        <IconButton icon={MoreVerticalIcon} label={label} size="md" />
      </TriggerProvider>
      <MenuLayer button={button} label={label} items={items} size={size} open={open} onOpenChange={setOpen} align="end" />
    </View>
  );
}

const styles = StyleSheet.create({ row: { flexDirection: 'row', alignItems: 'center' }, content: restOfRow });
