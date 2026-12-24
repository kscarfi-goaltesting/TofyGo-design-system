import { createContext, use, type ReactNode, type Ref } from 'react';
import type { HostInstance } from 'react-native';
import { useMergedRef } from './refs.ts';

/** Popover, menü ya da Tooltip'in içindeki butona verdiği bağ. */
export interface TriggerValue {
  ref?: Ref<HostInstance> | undefined;
  onPress?: (() => void) | undefined;
  onLongPress?: (() => void) | undefined;
  props?: { 'aria-expanded'?: boolean | undefined; accessibilityHint?: string | undefined } | undefined;
}

const TriggerContext = createContext<TriggerValue | null>(null);

export const useTrigger = (): TriggerValue | null => use(TriggerContext);

/** İç içe iki tetikleyici aynı butonu paylaşır: menü açan bir ikonun açıklaması da olabilir. `null` bağı keser. */
export function TriggerProvider({ value, children }: { value: TriggerValue | null; children: ReactNode }) {
  const outer = useTrigger();
  const ref = useMergedRef(value?.ref, outer?.ref);
  const shared = value && outer && { ref, onPress: value.onPress ?? outer.onPress, onLongPress: value.onLongPress ?? outer.onLongPress, props: { ...outer.props, ...value.props } };
  return <TriggerContext value={shared ?? value}>{children}</TriggerContext>;
}
