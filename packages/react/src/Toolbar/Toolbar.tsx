import { useEffect, useEffectEvent, useLayoutEffect, useRef, useState, type HTMLAttributes, type Ref } from 'react';
import { fitting, ToolbarTexts, useMessages, type MenuEntry, type ToolbarProps as CoreToolbarProps } from '@ds/core';
import { MoreHorizontalIcon, type IconData } from '@ds/icons';
import { DropdownMenu } from '../DropdownMenu/DropdownMenu.tsx';
import { Icon } from '../Icon/Icon.tsx';
import { Tooltip } from '../Tooltip/Tooltip.tsx';
import { cx } from '../internal/cx.ts';
import { useDisabled } from '../internal/disabled.ts';
import { usePress } from '../internal/press.ts';
import { useMergedRef } from '../internal/refs.ts';
import { useRoving } from '../internal/roving.ts';
import type { WebProps } from '../internal/web-props.ts';

export interface ToolbarProps extends CoreToolbarProps, WebProps<HTMLDivElement> {}

interface ToolProps extends Pick<HTMLAttributes<HTMLButtonElement>, 'tabIndex' | 'onFocus'> {
  label: string;
  icon: IconData;
  size: CoreToolbarProps['size'];
  onPress?: (() => void) | undefined;
  selected?: boolean | undefined;
  disabled?: boolean | undefined;
  ref?: Ref<HTMLButtonElement> | undefined;
}

/** Görünüşü IconButton'dır; ondan tek farkı sıranın odak durağına bağlı olmasıdır. */
function Tool({ label, icon, size, onPress, selected, disabled: off, tabIndex, onFocus, ref }: ToolProps) {
  const disabled = useDisabled(off);
  const { props, presses } = usePress({ onPress, inactive: disabled, ref });
  return (
    <button
      {...props}
      type="button"
      className="ds-icon-button ds-toolbar__tool ds-press"
      tabIndex={tabIndex}
      onFocus={onFocus}
      data-variant="quiet"
      data-size={size}
      data-selected={selected || undefined}
      data-disabled={disabled || undefined}
      aria-label={label}
      aria-describedby={undefined}
      aria-pressed={selected}
      aria-disabled={disabled || undefined}
    >
      <Icon icon={icon} tone="inherit" playKey={presses} />
    </button>
  );
}

export function Toolbar({ label, items, size = 'md', testID, className, id, ref }: ToolbarProps) {
  const messages = useMessages(ToolbarTexts);
  const root = useRef<HTMLDivElement>(null);
  /** Sığan parça sayısı. Ölçülene kadar hepsi çizilir. */
  const [count, setCount] = useState<number | null>(null);
  const shown = items.slice(0, count ?? items.length);
  const hidden = items.slice(shown.length).filter((item, index) => index > 0 || item.type !== 'separator');
  const tools = shown.filter((item) => item.type !== 'separator');
  const roving = useRoving({ count: tools.length + (hidden.length > 0 ? 1 : 0) });

  // Ayracın genişliği sıradan ölçülür; menüye geçmiş ayraç için son ölçülen kalır.
  const separator = useRef(0);
  /** Odaktaki buton menüye geçerse odak "More" butonuna gider. */
  const held = useRef(false);
  const measure = () => {
    const row = root.current;
    const tool = row?.querySelector<HTMLElement>('button')?.offsetWidth;
    if (!row || !tool) return;
    separator.current = row.querySelector<HTMLElement>('.ds-toolbar__separator')?.offsetWidth ?? separator.current;
    const next = fitting(items, row.clientWidth, { tool, separator: separator.current, gap: Number.parseFloat(getComputedStyle(row).columnGap) || 0 });
    held.current = row.contains(document.activeElement);
    setCount(next);
  };
  // Tarayıcı çizmeden önce ölçülür: sığmayan buton bir an bile görünmez.
  useLayoutEffect(measure, [items, size]);
  const resized = useEffectEvent(measure);
  useEffect(() => {
    const observer = new ResizeObserver(() => resized());
    if (root.current) observer.observe(root.current);
    return () => observer.disconnect();
  }, []);
  useLayoutEffect(() => {
    if (held.current && !root.current?.contains(document.activeElement)) root.current?.querySelector<HTMLElement>('button:last-of-type')?.focus();
    held.current = false;
  }, [count]);

  return (
    <div
      ref={useMergedRef(root, ref)}
      id={id}
      role="toolbar"
      aria-label={label}
      className={cx('ds-toolbar', 'ds-wide', className)}
      data-size={size}
      data-measuring={count === null || undefined}
      data-testid={testID}
      onKeyDown={(event) => {
        // Yukarı ve aşağı ok sayfanındır; "More" üzerindeyken menüyü açar.
        if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') roving.onKeyDown(event);
      }}
    >
      {shown.map((item) => {
        if (item.type === 'separator') return <span key={item.id} role="separator" aria-orientation="vertical" className="ds-toolbar__separator" />;
        const { id: key, type: _type, ...tool } = item;
        return (
          <Tooltip key={key} content={item.label}>
            <Tool {...tool} {...roving.item(tools.indexOf(item))} size={size} />
          </Tooltip>
        );
      })}
      {hidden.length > 0 && <DropdownMenu label={messages.more} items={hidden as MenuEntry[]} trigger={<Tool {...roving.item(tools.length)} label={messages.more} icon={MoreHorizontalIcon} size={size} />} />}
    </div>
  );
}
