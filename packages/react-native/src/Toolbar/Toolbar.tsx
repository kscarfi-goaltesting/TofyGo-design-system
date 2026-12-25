import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { fitting, ToolbarTexts, useMessages, type MenuEntry, type ToolbarProps as CoreToolbarProps } from '@ds/core';
import { MoreHorizontalIcon } from '@ds/icons';
import { DropdownMenu } from '../DropdownMenu/DropdownMenu.tsx';
import { IconButton } from '../IconButton/IconButton.tsx';
import { useTokens } from '../AppProvider/context.ts';
import { Tooltip } from '../Tooltip/Tooltip.tsx';
import type { NativeProps } from '../internal/native-props.ts';
import { TriggerProvider } from '../internal/trigger.tsx';

export interface ToolbarProps extends CoreToolbarProps, NativeProps {}

/** Tooltip'in ipucu butonun adını yineler: okuyucu aynı sözü iki kez söylemesin. */
const unhinted = { props: { accessibilityHint: undefined } };

export function Toolbar({ label, items, size = 'md', testID, style, ref }: ToolbarProps) {
  const messages = useMessages(ToolbarTexts);
  const t = useTokens();
  const token = t.toolbar;
  const tool = t.button.height[size];
  const [room, setRoom] = useState<number | null>(null);
  const shown = items.slice(0, room === null ? items.length : fitting(items, room, { tool, separator: token.separatorRoom, gap: token.gap[size] }));
  const hidden = items.slice(shown.length).filter((item, index) => index > 0 || item.type !== 'separator');
  return (
    <View
      ref={ref}
      testID={testID}
      role="toolbar"
      aria-label={label}
      onLayout={({ nativeEvent }) => setRoom(nativeEvent.layout.width)}
      // Yeri baştan ayrılır ama ölçülene kadar görünmez: sığmayan buton bir an görünüp kaybolmaz.
      style={[styles.row, { gap: token.gap[size], minHeight: tool }, room === null && [styles.measuring, { opacity: t.opacity.hidden }], style]}
    >
      {shown.map((item) =>
        item.type === 'separator' ? (
          <View key={item.id} style={[styles.separator, { width: token.separatorRoom }]}>
            <View style={{ width: t.lineWidth.divider, height: token.separatorHeight, backgroundColor: token.separator }} />
          </View>
        ) : (
          <Tooltip key={item.id} content={item.label}>
            <TriggerProvider value={unhinted}>
              <IconButton label={item.label} icon={item.icon} onPress={item.onPress} selected={item.selected} disabled={item.disabled} size={size} style={item.selected && { backgroundColor: token.selected }} />
            </TriggerProvider>
          </Tooltip>
        ),
      )}
      {hidden.length > 0 && <DropdownMenu label={messages.more} items={hidden as MenuEntry[]} trigger={<IconButton label={messages.more} icon={MoreHorizontalIcon} size={size} />} />}
    </View>
  );
}

const styles = StyleSheet.create({
  // Sıra kabının bütün genişliğini alır: kaç butonun sığdığı bu genişlikten bulunur.
  row: { flexDirection: 'row', alignItems: 'center', alignSelf: 'stretch', flexGrow: 1, flexShrink: 1, minWidth: 0 },
  // Ölçülmeden önce sığmayan butonlar ekranı genişletmez. Sonra kesmez: odak halkası sıranın dışına taşar.
  measuring: { overflow: 'hidden' },
  separator: { alignItems: 'center', justifyContent: 'center' },
});
