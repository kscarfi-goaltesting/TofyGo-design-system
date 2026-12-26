import type { Place } from '../components/shared.ts';

/** Yerin cümlesi. Sayı verildiyse hazır metinden kurulur, yazı verildiyse olduğu gibi söylenir. */
export const sayPlace = (place: Place | string, say: (value: number, total: number) => string): string => (typeof place === 'string' ? place : say(place.value, place.total));
