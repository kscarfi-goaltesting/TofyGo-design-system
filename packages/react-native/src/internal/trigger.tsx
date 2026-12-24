import { createContext, use, type ReactNode, type Ref } from 'react';
import type { HostInstance } from 'react-native';

/** Popover, menü ya da Tooltip'in içindeki butona verdiği bağ. */
export interface TriggerValue {
  ref?: Ref<HostInstance> | undefined;
  onPress?: (() => void) | undefined;
  onLongPress?: (() => void) | undefined;
  props?: { 'aria-expanded'?: boolean | undefined; accessibilityHint?: string | undefined } | undefined;
}

const TriggerContext = createContext<TriggerValue | null>(null);

export const useTrigger = (): TriggerValue | null => use(TriggerContext);

export function TriggerProvider({ value, children }: { value: TriggerValue | null; children: ReactNode }) {
  return <TriggerContext value={value}>{children}</TriggerContext>;
}
