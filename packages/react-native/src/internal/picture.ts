import { createContext } from 'react';

/** Yan yana duran şıkta çizimin eni: kart genişledikçe büyür. Kartın enini bilen grup verir. */
export const PictureContext = createContext<number | null>(null);
