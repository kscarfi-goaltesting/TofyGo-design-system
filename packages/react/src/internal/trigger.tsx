import { createContext, useContext, type AriaAttributes, type ReactNode, type Ref } from 'react';
import { chain } from './chain.ts';
import { useMergedRef } from './refs.ts';

/**
 * Popover, DropdownMenu ve Tooltip kendi içindeki butonu tetikleyici yapar:
 * `<Popover trigger={<Button>Info</Button>}>`. Buton bu bağlamı okur, uygulama bir şey yazmaz.
 */
export interface TriggerValue {
  ref?: Ref<HTMLElement> | undefined;
  onPress?: (() => void) | undefined;
  props?: (AriaAttributes & { id?: string | undefined; onKeyDown?: React.KeyboardEventHandler | undefined; onBlur?: (() => void) | undefined }) | undefined;
}
const TriggerContext = createContext<TriggerValue | null>(null);

export const useTrigger = (): TriggerValue | null => useContext(TriggerContext);

/** İç içe iki tetikleyici aynı butonu paylaşır: menü açan bir ikonun açıklaması da olabilir. `null` bağı keser. */
export function TriggerProvider({ value, children }: { value: TriggerValue | null; children: ReactNode }) {
  const outer = useTrigger();
  const ref = useMergedRef(value?.ref, outer?.ref);
  const shared = value &&
    outer && {
      ref,
      onPress: chain(value.onPress, outer.onPress),
      props: { ...outer.props, ...value.props, onKeyDown: chain(value.props?.onKeyDown, outer.props?.onKeyDown), onBlur: chain(value.props?.onBlur, outer.props?.onBlur) },
    };
  return <TriggerContext value={shared ?? value}>{children}</TriggerContext>;
}
