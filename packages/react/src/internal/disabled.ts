import { createContext, use } from 'react';

/** Kapalı bir Fieldset'in içinde miyiz? Alan ve buton hem kapanır hem kapalı görünür. */
export const DisabledContext = createContext(false);

/** Alanın kendi `disabled` değeri ile çevresindeki Fieldset'inki. */
export function useDisabled(own: boolean | undefined): boolean {
  return use(DisabledContext) || own === true;
}
