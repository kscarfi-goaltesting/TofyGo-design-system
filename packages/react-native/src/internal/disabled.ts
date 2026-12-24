import { createContext, use } from 'react';

/** Kapalı bir Fieldset'in içi. Web'de bunu `<fieldset disabled>` kendisi yapar. */
export const DisabledContext = createContext(false);

/** Alan kendisi mi kapalı, yoksa içinde durduğu Fieldset mi? */
export function useDisabled(own: boolean | undefined): boolean {
  return use(DisabledContext) || own === true;
}
