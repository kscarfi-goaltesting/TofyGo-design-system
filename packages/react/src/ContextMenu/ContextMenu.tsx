import { use, useRef, useState } from 'react';
import type { ContextMenuProps as CoreContextMenuProps } from '@tofygo/core';
import { MoreVerticalIcon } from '@tofygo/icons';
import { IconButton } from '../IconButton/IconButton.tsx';
import { cx } from '../internal/cx.ts';
import { ListContext } from '../internal/list.ts';
import { MenuLayer, type MenuLayerProps } from '../internal/menu.tsx';
import { TriggerProvider } from '../internal/trigger.tsx';
import type { WebProps } from '../internal/web-props.ts';

export interface ContextMenuProps extends CoreContextMenuProps, WebProps<HTMLDivElement> {}

export function ContextMenu({ children, label, items, size = 'md', testID, className, id, ref }: ContextMenuProps) {
  const [open, setOpen] = useState(false);
  const [start, setStart] = useState<MenuLayerProps['start']>(true);
  /** Sağ tıklanan nokta. Görünen butonla açıldıysa yoktur, menü butonun yanında durur. */
  const [point, setPoint] = useState<{ x: number; y: number } | null>(null);
  const button = useRef<HTMLElement>(null);
  /** Menü satırdan açıldıysa odak satıra döner, yandaki butona değil. */
  const from = useRef<Element | null>(null);
  // Listenin içinde satırın yerini kendisi tutar; sarılan ListItem ikinci bir `li` açmaz.
  const Root = use(ListContext) ? 'li' : 'div';
  return (
    <Root
      ref={ref as never}
      id={id}
      className={cx('tg-context-menu', className)}
      data-testid={testID}
      onContextMenu={(event) => {
        event.preventDefault();
        const focused = document.activeElement;
        from.current = event.currentTarget.contains(focused) ? focused : button.current;
        setPoint({ x: event.clientX, y: event.clientY });
        // Menü tuşu ve Shift+F10 da bu olayı verir; onlarda düğme basılı değildir.
        setStart(event.button === 2 ? true : 'first');
        setOpen(true);
      }}
    >
      <div className="tg-context-menu__content">
        <ListContext value={false}>{children}</ListContext>
      </div>
      <TriggerProvider
        value={{
          ref: button,
          onPress: () => {
            from.current = button.current;
            setPoint(null);
            setStart(button.current?.matches(':focus-visible') ? 'first' : true);
            setOpen(!open);
          },
          props: { 'aria-haspopup': 'menu', 'aria-expanded': open },
        }}
      >
        <IconButton icon={MoreVerticalIcon} label={label} size="md" />
      </TriggerProvider>
      <MenuLayer
        button={button}
        label={label}
        items={items}
        size={size}
        open={open}
        onOpenChange={setOpen}
        start={start}
        returnTo={from}
        placement={point ? 'bottom start' : 'bottom end'}
        getTargetRect={point ? () => new DOMRect(point.x, point.y, 0, 0) : undefined}
      />
    </Root>
  );
}
