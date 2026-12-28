import { createContext } from 'react';

/** Listenin içinde miyiz? Satır orada `li` olur; tek başına duran satır da geçerli HTML'dir. */
export const ListContext = createContext(false);

/**
 * Uyarı penceresinin gövdesinde miyiz? O gövde pencerenin açıklamasıdır. Adı yazan liste orada yalnızca adıyla okunur,
 * satırları atlanır; bu yüzden adını yazmaz.
 */
export const DescribesContext = createContext(false);
