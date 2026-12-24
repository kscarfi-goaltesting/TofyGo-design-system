import { useId, useRef, useState } from 'react';
import { useDisclosure, type DropdownMenuProps as CoreDropdownMenuProps } from '@tofygo/core';
import { MenuLayer, type MenuLayerProps } from '../internal/menu.tsx';
import { TriggerProvider } from '../internal/trigger.tsx';
import type { WebProps } from '../internal/web-props.ts';

/** `className`, `id` ve `ref` açılan menüyedir; butonunkiler `trigger` içindeki butona verilir. */
export interface DropdownMenuProps extends CoreDropdownMenuProps, WebProps<HTMLElement> {}

export function DropdownMenu({ trigger, label, items, open, onOpenChange, size = 'md', testID, className, id, ref }: DropdownMenuProps) {
  const { isOpen, setOpen } = useDisclosure({ open, onOpenChange });
  const [start, setStart] = useState<MenuLayerProps['start']>(true);
  const button = useRef<HTMLElement>(null);
  const ownId = useId();
  const menuId = id ?? ownId;
  const openAt = (from: MenuLayerProps['start']) => {
    setStart(from);
    setOpen(true);
  };
  return (
    <>
      <TriggerProvider
        value={{
          ref: button,
          // Klavyeyle açılınca ilk satır hazır olur; fareyle açılınca hiçbir satır işaretli görünmez.
          onPress: () => (isOpen ? setOpen(false) : openAt(button.current?.matches(':focus-visible') ? 'first' : true)),
          props: {
            'aria-haspopup': 'menu',
            'aria-expanded': isOpen,
            'aria-controls': isOpen ? menuId : undefined,
            onKeyDown: (event) => {
              if (isOpen || (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') || event.currentTarget.getAttribute('aria-disabled') === 'true') return;
              event.preventDefault();
              openAt(event.key === 'ArrowDown' ? 'first' : 'last');
            },
          },
        }}
      >
        {trigger}
      </TriggerProvider>
      <MenuLayer ref={ref} id={menuId} testID={testID} className={className} button={button} label={label} items={items} size={size} open={isOpen} onOpenChange={setOpen} start={start} />
    </>
  );
}
