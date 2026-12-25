import { use, type Ref, type RefObject } from 'react';
import { Header, Menu, MenuItem, MenuSection } from 'react-aria-components/Menu';
import { menuGroups, type MenuAction, type MenuEntry, type MenuSize } from '@ds/core';
import { CheckIcon } from '@ds/icons';
import { Icon } from '../Icon/Icon.tsx';
import { useEffects } from '../AppProvider/context.ts';
import { useDanger } from './adult-only.ts';
import { cx } from './cx.ts';
import { Mark } from './Mark.tsx';
import { AnchoredLayer, type AnchoredLayerProps } from './overlay.tsx';
import { PreviewContext } from './preview.ts';

export interface MenuLayerProps {
  /** Menüyü açan buton. */
  button: RefObject<Element | null>;
  label: string;
  items: readonly MenuEntry[];
  size: MenuSize;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Açılınca odak nereye gider: klavyeyle açıldıysa ilk ya da son satıra, fareyle açıldıysa menünün kendisine. */
  start: true | 'first' | 'last';
  placement?: AnchoredLayerProps['placement'];
  getTargetRect?: AnchoredLayerProps['getTargetRect'];
  /** Kapanınca odağın döneceği yer, menüyü açan buton değilse. */
  returnTo?: RefObject<Element | null> | undefined;
  className?: string | undefined;
  id?: string | undefined;
  testID?: string | undefined;
  ref?: Ref<HTMLElement> | undefined;
}

/** DropdownMenu ile ContextMenu'nün açılan menüsü. Dar pencerede alttan gelir. */
export function MenuLayer({ button, label, items, size, open, onOpenChange, start, placement = 'bottom start', getTargetRect, returnTo, className, id, testID, ref }: MenuLayerProps) {
  const effects = useEffects();
  const preview = use(PreviewContext);
  const groups = menuGroups(items);
  const risky = groups.flatMap((group) => group.items).find((item) => item.tone === 'danger');
  useDanger(risky !== undefined, risky?.icon);
  const hasIcons = groups.some((group) => group.items.some((item) => item.icon));
  const press = (item: MenuAction) => {
    effects.sound(item.selected === undefined ? 'tap' : 'select');
    effects.haptic('tap');
    item.onPress();
  };
  return (
    <AnchoredLayer ref={ref} id={id} testID={testID} size={size} list className={cx('ds-menu', className)} anchor={{ ref: button, isOpen: open, onOpenChange, returnTo }} title={label} placement={placement} getTargetRect={getTargetRect}>
      <Menu aria-label={label} autoFocus={preview ? false : start} onClose={() => onOpenChange(false)} className="ds-options">
        {groups.map((group) => (
          <MenuSection
            key={group.id}
            id={group.id}
            className="ds-options__group"
            // Seçim satırları birkaçı birden değişebilsin diye menüyü kapatmaz.
            {...(group.isChoice && { selectionMode: 'multiple', shouldCloseOnSelect: false, selectedKeys: group.items.filter((item) => item.selected).map((item) => item.id) })}
          >
            {group.heading && <Header className="ds-options__heading">{group.heading}</Header>}
            {group.items.map((item) => (
              <MenuItem key={item.id} id={item.id} textValue={item.label} isDisabled={item.disabled} onAction={() => press(item)} className="ds-option ds-press" data-size={size} data-tone={item.tone}>
                {hasIcons && <span className="ds-option__icon">{item.icon && <Icon icon={item.icon} tone="inherit" />}</span>}
                <span className="ds-option__text">{item.label}</span>
                {group.isChoice && <Mark icon={CheckIcon} visible={item.selected === true} tone="primary" />}
              </MenuItem>
            ))}
          </MenuSection>
        ))}
      </Menu>
    </AnchoredLayer>
  );
}
