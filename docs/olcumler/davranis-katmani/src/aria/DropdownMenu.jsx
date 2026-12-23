import { Menu, MenuItem, MenuTrigger, Popover } from "react-aria-components/Menu";
export function DropdownMenu({ trigger, items, onAction, open, onOpenChange }) {
  return (
    <MenuTrigger isOpen={open} onOpenChange={onOpenChange}>
      {trigger}
      <Popover className="katman liste">
        <Menu onAction={onAction}>
          {items.map((o) => <MenuItem key={o.id} id={o.id} isDisabled={o.disabled} className="secenek">{o.label}</MenuItem>)}
        </Menu>
      </Popover>
    </MenuTrigger>
  );
}
