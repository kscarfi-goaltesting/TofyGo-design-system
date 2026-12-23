import { createContext, useContext, type AriaAttributes, type ReactNode, type Ref } from 'react';

/**
 * Popover, DropdownMenu ve Tooltip kendi içindeki butonu tetikleyici yapar:
 * `<Popover trigger={<Button>Info</Button>}>`. Buton bu bağlamı okur, uygulama bir şey yazmaz.
 */
export interface TriggerValue {
  ref?: Ref<HTMLElement> | undefined;
  onPress?: (() => void) | undefined;
  props?: (AriaAttributes & { id?: string | undefined; onKeyDown?: React.KeyboardEventHandler | undefined; onFocus?: (() => void) | undefined; onBlur?: (() => void) | undefined; onPointerEnter?: React.PointerEventHandler | undefined; onPointerLeave?: React.PointerEventHandler | undefined }) | undefined;
}
const TriggerContext = createContext<TriggerValue | null>(null);

export const useTrigger = (): TriggerValue | null => useContext(TriggerContext);
export const TriggerProvider = ({ value, children }: { value: TriggerValue | null; children: ReactNode }) => <TriggerContext value={value}>{children}</TriggerContext>;
