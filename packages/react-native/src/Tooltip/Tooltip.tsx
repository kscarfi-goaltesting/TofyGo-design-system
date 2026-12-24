import { use, useRef, useState } from 'react';
import { Text, View, type HostInstance } from 'react-native';
import { TooltipTexts, useMessages, type TooltipProps as CoreTooltipProps } from '@tofygo/core';
import { InfoIcon } from '@tofygo/icons';
import { IconButton } from '../IconButton/IconButton.tsx';
import { useTokens } from '../TofyProvider/context.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { AnchoredLayer, PreviewContext } from '../internal/overlay.tsx';
import { TriggerProvider } from '../internal/trigger.tsx';

/** `style` ve `ref` açıklama balonunadır; butonunkiler `children` içindeki butona verilir. */
export interface TooltipProps extends CoreTooltipProps, NativeProps {}

export function Tooltip({ content, children, label, placement = 'top', testID, style, ref }: TooltipProps) {
  const t = useTokens();
  const messages = useMessages(TooltipTexts);
  const preview = use(PreviewContext);
  const [isOpen, setOpen] = useState(false);
  const button = useRef<HostInstance>(null);
  const open = () => setOpen(true);
  const trigger = (
    <TriggerProvider key="trigger" value={{ ref: button, ...(children ? { onLongPress: open } : { onPress: open }), props: { accessibilityHint: content } }}>
      {children ?? <IconButton icon={InfoIcon} label={label ?? messages.label} size="sm" />}
    </TriggerProvider>
  );
  const bubble = (
    <AnchoredLayer
      key="bubble"
      ref={ref}
      testID={testID}
      anchor={{ ref: button, isOpen: isOpen || preview, onOpenChange: setOpen }}
      title={content}
      placement={placement}
      stay
      still
      width={t.tooltip.width}
      padding={0}
      style={[{ width: 'auto', maxWidth: t.tooltip.width, borderRadius: t.tooltip.radius, borderColor: t.tooltip.fill, backgroundColor: t.tooltip.fill }, preview && { alignSelf: 'flex-start' }, style]}
    >
      <View style={{ paddingHorizontal: t.tooltip.padding, paddingVertical: t.tooltip.paddingBlock }}>
        <Text style={[t.tooltip.type, { color: t.tooltip.text }]}>{content}</Text>
      </View>
    </AnchoredLayer>
  );
  return preview && placement !== 'bottom' ? [bubble, trigger] : [trigger, bubble];
}
