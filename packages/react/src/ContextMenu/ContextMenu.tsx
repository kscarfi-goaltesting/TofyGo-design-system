import { use, useRef, useState } from 'react';
import type { ContextMenuProps as CoreContextMenuProps } from '@ds/core';
import { MoreVerticalIcon } from '@ds/icons';
import { IconButton } from '../IconButton/IconButton.tsx';
import { cx } from '../internal/cx.ts';
import { ListContext } from '../internal/list.ts';
import { MenuLayer, type MenuLayerProps } from '../internal/menu.tsx';
import { PreviewContext } from '../internal/preview.ts';
import { TriggerProvider } from '../internal/trigger.tsx';
import type { WebProps } from '../internal/web-props.ts';

export interface ContextMenuProps extends CoreContextMenuProps, WebProps<HTMLDivElement> {}

export function ContextMenu({ children, label, items, size = 'md', testID, className, id, ref }: ContextMenuProps) {
  const [open, setOpen] = useState(use(PreviewContext));
  const [start, setStart] = useState<MenuLayerProps['start']>(true);
  /** Sağ tıklanan nokta. Görünen butonla açıldıysa yoktur, menü butonun yanında durur. */
  const [point, setPoint] = useState<{ x: number; y: number } | null>(null);
  const button = useRef<HTMLElement>(null);
  /** Menü satırdan açıldıysa odak satıra döner, yandaki butona değil. */
  const from = useRef<Element | null>(null);
  // Listenin içinde satırın yerini kendisi tutar; sarılan ListItem ikinci bir `li` açmaz.
  const Root = use(ListContext) ? 'li' : 'div';
  const openAt = (root: Element, at: { x: number; y: number }, first: MenuLayerProps['start']) => {
    const focused = document.activeElement;
    from.current = root.contains(focused) ? focused : button.current;
    setPoint(at);
    setStart(first);
    setOpen(true);
  };
  return (
    <Root
      ref={ref as never}
      id={id}
      className={cx('ds-context-menu', className)}
      data-testid={testID}
      onContextMenu={(event) => {
        event.preventDefault();
        // Açık menünün üstündeki sağ tık da React ağacından buraya gelir; menü yerinden oynamaz.
        if (event.currentTarget.contains(event.target as Node)) openAt(event.currentTarget, { x: event.clientX, y: event.clientY }, event.button === 2 ? true : 'first');
      }}
      onKeyDown={(event) => {
        // Mac'te ve Safari'de bu tuşlar `contextmenu` olayını vermez.
        if ((event.key !== 'ContextMenu' && !(event.key === 'F10' && event.shiftKey)) || !event.currentTarget.contains(event.target as Node)) return;
        event.preventDefault();
        const { left, bottom } = (event.target as Element).getBoundingClientRect();
        openAt(event.currentTarget, { x: left, y: bottom }, 'first');
      }}
    >
      <div className="ds-context-menu__content">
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
