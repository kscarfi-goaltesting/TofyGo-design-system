import { useRef } from 'react';
import type { HostInstance } from 'react-native';
import { useDisclosure, type PopoverProps as CorePopoverProps } from '@tofygo/core';
import { useTokens } from '../TofyProvider/context.ts';
import type { NativeProps } from '../internal/native-props.ts';
import { AnchoredLayer } from '../internal/overlay.tsx';
import { TriggerProvider } from '../internal/trigger.tsx';

/** `style` ve `ref` açılan paneledir; butonunkiler `trigger` içindeki butona verilir. */
export interface PopoverProps extends CorePopoverProps, NativeProps {}

export function Popover({ trigger, title, children, open, defaultOpen, onOpenChange, placement = 'bottom', size = 'sm', testID, style, ref }: PopoverProps) {
  const t = useTokens();
  const { isOpen, setOpen } = useDisclosure({ open, defaultOpen, onOpenChange });
  const button = useRef<HostInstance>(null);
  return (
    <>
      <TriggerProvider value={{ ref: button, onPress: () => setOpen(!isOpen), props: { 'aria-expanded': isOpen } }}>{trigger}</TriggerProvider>
      <AnchoredLayer ref={ref} testID={testID} style={style} anchor={{ ref: button, isOpen, onOpenChange: setOpen }} title={title} header placement={placement} width={t.popover.width[size]} padding={t.popover.padding}>
        {children}
      </AnchoredLayer>
    </>
  );
}
