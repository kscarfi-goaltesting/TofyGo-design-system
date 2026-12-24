import { useRef } from 'react';
import type { HostInstance } from 'react-native';
import { useDisclosure, type DropdownMenuProps as CoreDropdownMenuProps } from '@tofygo/core';
import { MenuLayer } from '../internal/menu.tsx';
import type { NativeProps } from '../internal/native-props.ts';
import { TriggerProvider } from '../internal/trigger.tsx';

/** `style` ve `ref` açılan menüyedir; butonunkiler `trigger` içindeki butona verilir. */
export interface DropdownMenuProps extends CoreDropdownMenuProps, NativeProps {}

export function DropdownMenu({ trigger, label, items, open, onOpenChange, size = 'md', testID, style, ref }: DropdownMenuProps) {
  const { isOpen, setOpen } = useDisclosure({ open, onOpenChange });
  const button = useRef<HostInstance>(null);
  return (
    <>
      <TriggerProvider value={{ ref: button, onPress: () => setOpen(!isOpen), props: { 'aria-expanded': isOpen } }}>{trigger}</TriggerProvider>
      <MenuLayer ref={ref} testID={testID} style={style} button={button} label={label} items={items} size={size} open={isOpen} onOpenChange={setOpen} />
    </>
  );
}
