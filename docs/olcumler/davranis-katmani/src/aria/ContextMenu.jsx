import { Menu, MenuItem, MenuTrigger, Popover } from "react-aria-components/Menu";
import { Pressable } from "react-aria-components/Pressable";
export function ContextMenu({ children, items, onAction }) {
  return (
    <MenuTrigger trigger="contextMenu">
      <Pressable>{children}</Pressable>
      <Popover className="katman liste">
        <Menu onAction={onAction}>
          {items.map((o) => <MenuItem key={o.id} id={o.id} isDisabled={o.disabled} className="secenek">{o.label}</MenuItem>)}
        </Menu>
      </Popover>
    </MenuTrigger>
  );
}
