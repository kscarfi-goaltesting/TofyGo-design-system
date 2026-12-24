import { useId, useRef } from 'react';
import { useDisclosure, type PopoverProps as CorePopoverProps } from '@tofygo/core';
import { cx } from '../internal/cx.ts';
import { AnchoredLayer } from '../internal/overlay.tsx';
import { TriggerProvider } from '../internal/trigger.tsx';
import type { WebProps } from '../internal/web-props.ts';

/** `className`, `id` ve `ref` açılan paneledir; butonunkiler `trigger` içindeki butona verilir. */
export interface PopoverProps extends CorePopoverProps, WebProps<HTMLElement> {}

export function Popover({ trigger, title, children, open, defaultOpen, onOpenChange, placement = 'bottom', size = 'sm', testID, className, id, ref }: PopoverProps) {
  const { isOpen, setOpen } = useDisclosure({ open, defaultOpen, onOpenChange });
  const button = useRef<HTMLElement>(null);
  const ownId = useId();
  const panelId = id ?? ownId;
  return (
    <>
      <TriggerProvider value={{ ref: button, onPress: () => setOpen(!isOpen), props: { 'aria-haspopup': 'dialog', 'aria-expanded': isOpen, 'aria-controls': isOpen ? panelId : undefined } }}>{trigger}</TriggerProvider>
      <AnchoredLayer ref={ref} id={panelId} testID={testID} size={size} className={cx('tg-popover', className)} anchor={{ ref: button, isOpen, onOpenChange: setOpen }} title={title} header placement={placement}>
        {children}
      </AnchoredLayer>
    </>
  );
}
